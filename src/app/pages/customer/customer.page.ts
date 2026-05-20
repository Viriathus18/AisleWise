import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { Category, Product } from '../../shared/models/product.model';
import { CartService } from '../../shared/services/cart.service';
import { ProductCatalogService } from '../../shared/services/product-catalog.service';

type CustomerPane = 'browse' | 'search' | 'detail';

@Component({
  selector: 'app-customer-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SiteHeaderComponent,
    SiteFooterComponent,
    ProductCardComponent,
  ],
  templateUrl: './customer.page.html',
  styleUrl: './customer.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class CustomerPage implements OnInit {
  private readonly catalog = inject(ProductCatalogService);
  public readonly cart = inject(CartService);
  private readonly title = inject(Title);

  // ── Unwrapped plain arrays (safe for template regardless of Signal/plain) ──
  allProducts: Product[] = [];
  allCategories: Category[] = [];

  // ── Precomputed safe arrays for template ───────────────────────────────
  categoriesWithoutAll: Category[] = [];

  // ── State ──────────────────────────────────────────────────────────────
  activeCategory = 'all';
  activeFilter = 'all';
  activeSort = 'default';
  searchQuery = '';
  pane: CustomerPane = 'browse';
  selectedProduct?: Product;
  mapVisible = false;
  toastMessage = '';
  toastType: 'success' | 'warn' = 'success';
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  // ── Lifecycle ──────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.title.setTitle('Shop — AisleWise');

    // Safely unwrap whether catalog returns Signal or plain array
    const rawProducts = this.catalog.products;
    const rawCategories = this.catalog.categories;

    this.allProducts = typeof rawProducts === 'function'
      ? (rawProducts as () => Product[])()
      : (rawProducts as Product[]);

    this.allCategories = typeof rawCategories === 'function'
      ? (rawCategories as () => Category[])()
      : (rawCategories as Category[]);

    this.categoriesWithoutAll = this.allCategories.slice(1);
  }

  // ── Computed: labels ───────────────────────────────────────────────────
  get activeCategoryLabel(): string {
    const cat = this.allCategories.find((c) => c.id === this.activeCategory);
    return cat ? `${cat.emoji} ${cat.label}` : 'Products';
  }

  get activeCategoryEmoji(): string {
    const cat = this.allCategories.find((c) => c.id === this.activeCategory);
    return cat?.emoji ?? '📦';
  }

  // ── Computed: product lists ────────────────────────────────────────────

  get bestSellers(): Product[] {
    return this.sortProducts(this.allProducts).slice(0, 8);
  }

  get onSaleProducts(): Product[] {
    return this.sortProducts(this.allProducts.filter((p) => p.discount));
  }

  get categoryProducts(): Product[] {
    const pool =
      this.activeCategory === 'all'
        ? this.allProducts
        : this.allProducts.filter((p) => p.cat === this.activeCategory);
    return this.sortProducts(pool);
  }

  get searchProducts(): Product[] {
    const query = this.searchQuery.trim().toLowerCase();
    let pool = [...this.allProducts];

    if (this.activeFilter === 'discount') {
      pool = pool.filter((p) => p.discount);
    } else if (this.activeFilter !== 'all') {
      pool = pool.filter((p) => p.cat === this.activeFilter);
    }

    if (query) {
      pool = pool
        .map((p) => {
          const name = p.name.toLowerCase();
          const words = name.split(' ');
          const priority =
            name.startsWith(query) || words.some((w) => w.startsWith(query))
              ? 1
              : name.includes(query)
              ? 2
              : 3;
          return { product: p, priority };
        })
        .filter((e) => e.priority < 3)
        .sort((a, b) => a.priority - b.priority)
        .map((e) => e.product);
    }

    return this.sortProducts(pool);
  }

  get normalSearchProducts(): Product[] {
    return this.searchProducts.filter((p) => !p.discount);
  }

  get discountedSearchProducts(): Product[] {
    return this.searchProducts.filter((p) => p.discount);
  }

  // ── Helpers ────────────────────────────────────────────────────────────

  categoryCount(category: Category): number {
    return category.id === 'all'
      ? this.allProducts.length
      : this.allProducts.filter((p) => p.cat === category.id).length;
  }

  // ── Navigation / pane control ──────────────────────────────────────────

  selectCategory(categoryId: string): void {
    this.activeCategory = categoryId;
    this.searchQuery = '';
    this.pane = 'browse';
  }

  updateSearch(query: string): void {
    this.searchQuery = query;
    this.pane = query.trim() ? 'search' : 'browse';
  }

  updateSort(sort: string): void {
    this.activeSort = sort;
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    this.pane = 'search';
  }

  seeAll(): void {
    this.activeCategory = 'all';
    this.searchQuery = '';
    this.activeFilter = 'all';
    this.pane = 'browse';
  }

  openDetail(product: Product): void {
    this.selectedProduct = product;
    this.pane = 'detail';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backFromDetail(): void {
    this.pane = this.searchQuery ? 'search' : 'browse';
    this.selectedProduct = undefined;
  }

  // ── Cart operations ────────────────────────────────────────────────────

  async addToCart(product: Product): Promise<void> {
    await this.cart.addProduct(product);
    this.showToast(`${product.name} added to cart ✓`);
  }

  async decrementCart(product: Product): Promise<void> {
    const qty = this.getCartQty(product);
    await this.cart.removeProduct(String(product.id));
    if (qty === 1) {
      this.showToast(`${product.name} removed from cart`, 'warn');
    }
  }

  getCartQty(product: Product): number {
    const items = this.cart.items ?? [];
    const entry = items.find((item) => item.productId === String(product.id));
    return entry ? entry.quantity : 0;
  }

  // ── Pricing & expiry ───────────────────────────────────────────────────

  discountedPrice(product: Product): number {
    return this.catalog.discountedPrice(product);
  }

  formatPrice(value: number): string {
    return `₹${value.toLocaleString('en-IN')}`;
  }

  formatExpiry(expiry: string): string {
    return new Date(expiry).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  daysUntilExpiry(expiry: string): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil(
      (new Date(expiry).getTime() - today.getTime()) / 86_400_000
    );
  }

  expiryMessage(product: Product): string {
    const days = this.daysUntilExpiry(product.expiry);
    if (days < 0) return 'This product has expired.';
    if (days <= 3) return `Expiring very soon — ${days} day${days !== 1 ? 's' : ''} left.`;
    if (days <= 30) return `Expires in ${days} days. Check before purchasing.`;
    return '';
  }

  expiryAlertClass(product: Product): string {
    const days = this.daysUntilExpiry(product.expiry);
    if (days < 0 || days <= 3) return 'danger';
    if (days <= 30) return 'warn';
    return '';
  }

  // ── Toast (public so template can call for wishlist/share) ─────────────

  showToastPublic(message: string, type: 'success' | 'warn' = 'success'): void {
    this.showToast(message, type);
  }

  // ── Sorting ────────────────────────────────────────────────────────────

  private sortProducts(products: Product[]): Product[] {
    switch (this.activeSort) {
      case 'price-asc':
        return [...products].sort(
          (a, b) => this.discountedPrice(a) - this.discountedPrice(b)
        );
      case 'price-desc':
        return [...products].sort(
          (a, b) => this.discountedPrice(b) - this.discountedPrice(a)
        );
      case 'name':
        return [...products].sort((a, b) => a.name.localeCompare(b.name));
      case 'expiry':
        return [...products].sort(
          (a, b) =>
            this.daysUntilExpiry(a.expiry) - this.daysUntilExpiry(b.expiry)
        );
      default:
        return [...products];
    }
  }

  private showToast(message: string, type: 'success' | 'warn' = 'success'): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastMessage = message;
    this.toastType = type;
    this.toastTimer = setTimeout(() => {
      this.toastMessage = '';
      this.toastTimer = null;
    }, 2400);
  }
}