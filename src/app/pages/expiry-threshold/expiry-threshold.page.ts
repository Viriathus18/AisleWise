import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { Product } from '../../shared/models/product.model';
import { ExpiryThresholdRecord, ExpiryThresholdService } from '../../shared/services/expiry-threshold.service';
import { ProductCatalogService } from '../../shared/services/product-catalog.service';

interface ExpiryForm {
  batchId: string;
  productId: string;
  category: string;
  shelfLife: number | null;
  thresholdDays: number;
  baseDiscountPercent: number | null;
  maxDiscountPercent: number | null;
}

interface LocalExpiryMeta {
  batchId: string;
  productName: string;
  category: string;
  shelfLife: number | null;
  savedAt: string;
}

@Component({
  selector: 'app-expiry-threshold-page',
  standalone: true,
  imports: [CommonModule, FormsModule, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './expiry-threshold.page.html',
  styleUrl: './expiry-threshold.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class ExpiryThresholdPage implements OnInit {
  private readonly catalog = inject(ProductCatalogService);
  private readonly expiryApi = inject(ExpiryThresholdService);
  private readonly title = inject(Title);

  readonly products = this.catalog.products;
  readonly categories = this.catalog.categories.filter((category) => category.id !== 'all');

  form: ExpiryForm = this.emptyForm();
  thresholds: ExpiryThresholdRecord[] = [];
  metadata: LocalExpiryMeta[] = this.readMetadata();
  selectedProduct?: Product;
  submitted = false;
  loading = false;
  statusMessage = '';
  statusType: 'success' | 'error' = 'success';
  modalRecord?: ExpiryThresholdRecord;
  nearExpiryDays = 7;

  constructor() {
    this.title.setTitle('Expiry Threshold');
  }

  ngOnInit(): void {
    this.loadThresholds();
  }

  get productDescription(): string {
    return this.selectedProduct?.desc ?? '';
  }

  get isThresholdInvalid(): boolean {
    return !!this.form.shelfLife && this.form.thresholdDays >= this.form.shelfLife;
  }

  get thresholdCount(): string {
    return `${this.thresholds.length} record${this.thresholds.length === 1 ? '' : 's'}`;
  }

  productMeta(record: ExpiryThresholdRecord): LocalExpiryMeta | undefined {
    return this.metadata.find((item) => item.batchId === record.batchId);
  }

  onProductChange(): void {
    this.selectedProduct = this.products.find((product) => String(product.id) === this.form.productId);
    if (this.selectedProduct) {
      this.form.category = this.selectedProduct.cat;
    }
  }

  changeThreshold(delta: number): void {
    this.form.thresholdDays = Math.max(1, Math.min(999, this.form.thresholdDays + delta));
  }

  async loadThresholds(): Promise<void> {
    this.loading = true;
    try {
      this.thresholds = await this.expiryApi.getAllProducts();
      this.showStatus('Expiry thresholds loaded.', 'success');
    } catch (error) {
      this.thresholds = this.readLocalThresholds();
      this.showStatus(this.thresholds.length ? 'Showing locally saved thresholds. Backend API is not reachable.' : this.messageFromError(error), 'error');
    } finally {
      this.loading = false;
    }
  }

  async loadNearExpiry(): Promise<void> {
    this.loading = true;
    try {
      this.thresholds = await this.expiryApi.getNearExpiry(this.nearExpiryDays);
      this.showStatus(`Showing thresholds within ${this.nearExpiryDays} days.`, 'success');
    } catch (error) {
      this.showStatus(this.messageFromError(error), 'error');
    } finally {
      this.loading = false;
    }
  }

  async saveThreshold(): Promise<void> {
    this.submitted = true;
    if (!this.isFormValid()) {
      this.showStatus('Please fix the highlighted fields.', 'error');
      return;
    }

    const request = {
      batchId: this.form.batchId.trim().toUpperCase(),
      thresholdDays: this.form.thresholdDays,
      baseDiscountPercent: Number(this.form.baseDiscountPercent),
      maxDiscountPercent: Number(this.form.maxDiscountPercent),
    };

    try {
      await this.expiryApi.setThreshold(request);
      await this.loadThresholds();
    } catch (error) {
      const localRecord = this.createLocalRecord(request);
      this.thresholds = [localRecord, ...this.thresholds];
      this.writeLocalThresholds(this.thresholds);
      this.showStatus(`Saved locally. ${this.messageFromError(error)}`, 'error');
    }

    this.saveMetadata(request.batchId);
    this.modalRecord = this.thresholds.find((record) => record.batchId === request.batchId) ?? this.createLocalRecord(request);
  }

  async deleteThreshold(record: ExpiryThresholdRecord): Promise<void> {
    this.thresholds = this.thresholds.filter((item) => item.thresholdId !== record.thresholdId);
    this.writeLocalThresholds(this.thresholds);

    if (record.thresholdId > 0) {
      try {
        await this.expiryApi.deleteExpiry(record.thresholdId);
        this.showStatus('Expiry configuration deleted.', 'success');
      } catch (error) {
        this.showStatus(this.messageFromError(error), 'error');
      }
    }
  }

  resetForm(): void {
    this.form = this.emptyForm();
    this.selectedProduct = undefined;
    this.submitted = false;
    this.showStatus('Form cleared.', 'success');
  }

  closeModal(): void {
    this.modalRecord = undefined;
    this.resetForm();
  }

  categoryLabel(categoryId?: string): string {
    const category = this.categories.find((item) => item.id === categoryId);
    return category ? `${category.emoji} ${category.label}` : 'Not set';
  }

  private isFormValid(): boolean {
    const base = Number(this.form.baseDiscountPercent);
    const max = Number(this.form.maxDiscountPercent);
    return !!this.form.batchId.trim()
      && !!this.form.productId
      && !!this.form.shelfLife
      && this.form.shelfLife >= 1
      && this.form.thresholdDays >= 1
      && !this.isThresholdInvalid
      && !Number.isNaN(base)
      && !Number.isNaN(max)
      && base >= 0
      && max >= 0
      && base <= 100
      && max <= 100
      && base <= max;
  }

  private saveMetadata(batchId: string): void {
    const meta: LocalExpiryMeta = {
      batchId,
      productName: this.selectedProduct?.name ?? 'Selected product',
      category: this.form.category,
      shelfLife: this.form.shelfLife,
      savedAt: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    };

    this.metadata = [meta, ...this.metadata.filter((item) => item.batchId !== batchId)];
    localStorage.setItem('expiryThresholdMeta', JSON.stringify(this.metadata));
  }

  private createLocalRecord(request: { batchId: string; thresholdDays: number; baseDiscountPercent: number; maxDiscountPercent: number }): ExpiryThresholdRecord {
    return {
      thresholdId: -Date.now(),
      batchId: request.batchId,
      thresholdDays: request.thresholdDays,
      baseDiscountPercent: request.baseDiscountPercent,
      maxDiscountPercent: request.maxDiscountPercent,
    };
  }

  private emptyForm(): ExpiryForm {
    return {
      batchId: '',
      productId: '',
      category: '',
      shelfLife: null,
      thresholdDays: 3,
      baseDiscountPercent: null,
      maxDiscountPercent: null,
    };
  }

  private showStatus(message: string, type: 'success' | 'error'): void {
    this.statusMessage = message;
    this.statusType = type;
  }

  private messageFromError(error: unknown): string {
    return error instanceof Error ? error.message : 'Something went wrong.';
  }

  private readMetadata(): LocalExpiryMeta[] {
    try {
      return JSON.parse(localStorage.getItem('expiryThresholdMeta') || '[]');
    } catch {
      return [];
    }
  }

  private readLocalThresholds(): ExpiryThresholdRecord[] {
    try {
      return JSON.parse(localStorage.getItem('expiryThresholdRecords') || '[]');
    } catch {
      return [];
    }
  }

  private writeLocalThresholds(records: ExpiryThresholdRecord[]): void {
    localStorage.setItem('expiryThresholdRecords', JSON.stringify(records));
  }
}
