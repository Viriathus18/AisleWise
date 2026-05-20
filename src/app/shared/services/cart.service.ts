import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItemView, Product } from '../models/product.model';
import { ProductCatalogService } from './product-catalog.service';

const CART_KEY = 'AISLEWISE_CART_ITEMS';
const CART_ID_KEY = 'AISLEWISE_CART_ID';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly catalog = inject(ProductCatalogService);
  private readonly itemsSubject = new BehaviorSubject<CartItemView[]>(this.readLocalCart());
  readonly items$ = this.itemsSubject.asObservable();

  get items(): CartItemView[] {
    return this.itemsSubject.value;
  }

  get cartId(): number {
    const stored = Number(localStorage.getItem(CART_ID_KEY));
    if (stored > 0) {
      return stored;
    }

    localStorage.setItem(CART_ID_KEY, '1');
    return 1;
  }

  get itemCount(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  get subtotal(): number {
    return this.items.reduce((total, item) => total + item.quantity * item.price, 0);
  }

  async addProduct(product: Product, quantity = 1): Promise<void> {
    const price = this.catalog.discountedPrice(product);
    const productId = String(product.id);
    const items = [...this.items];
    const existing = items.find((item) => item.productId === productId);

    if (existing) {
      existing.quantity += quantity;
      existing.quantity_requested = existing.quantity;
      existing.price = price;
    } else {
      items.push({
        cartId: this.cartId,
        productId,
        quantity,
        quantity_requested: quantity,
        price,
        name: product.name,
        emoji: product.emoji,
        aisle: product.aisle,
        shelf: product.shelf,
      });
    }

    this.setItems(items);
    await this.postJson('/api/cart/add', {
      cartId: this.cartId,
      productId,
      quantity,
      quantity_requested: quantity,
      price,
    });
  }

  async loadCart(): Promise<'success' | 'local' | 'empty'> {
    const localItems = this.readLocalCart();

    try {
      const response = await fetch(`/api/cart/${this.cartId}`);
      if (!response.ok) {
        this.setItems(localItems);
        return localItems.length ? 'local' : 'empty';
      }

      const backendItems = await response.json();
      const merged = backendItems.map((item: Partial<CartItemView>) => this.normalizeItem(item));
      this.setItems(merged);
      return merged.length ? 'success' : 'empty';
    } catch {
      this.setItems(localItems);
      return localItems.length ? 'local' : 'empty';
    }
  }

  async removeProduct(productId: string): Promise<void> {
    this.setItems(this.items.filter((item) => item.productId !== productId));

    try {
      await fetch(`/api/cart/${this.cartId}/product/${productId}`, { method: 'DELETE' });
    } catch {
      // Local cart remains updated when the backend is unavailable.
    }
  }

  async checkout(): Promise<boolean> {
    if (!this.items.length) {
      return false;
    }

    try {
      const response = await fetch(`/api/cart/${this.cartId}/checkout`, { method: 'POST' });
      if (!response.ok) {
        return false;
      }

      this.setItems([]);
      return true;
    } catch {
      return false;
    }
  }

  private async postJson(url: string, body: unknown): Promise<void> {
    try {
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    } catch {
      // The local cart is the optimistic source when the backend is offline.
    }
  }

  private setItems(items: CartItemView[]): void {
    this.itemsSubject.next(items);
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }

  private readLocalCart(): CartItemView[] {
    try {
      const items = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return items.map((item: Partial<CartItemView>) => this.normalizeItem(item));
    } catch {
      return [];
    }
  }

  private normalizeItem(item: Partial<CartItemView>): CartItemView {
    const productId = String(item.productId);
    const product = this.catalog.findProduct(productId);
    const quantity = Number(item.quantity ?? item.quantity_requested ?? 0) || 0;

    return {
      cartItemId: item.cartItemId,
      cartId: Number(item.cartId ?? this.cartId),
      productId,
      quantity,
      quantity_requested: quantity,
      price: Number(item.price ?? (product ? this.catalog.discountedPrice(product) : 0)),
      name: item.name || product?.name || `Product ${productId}`,
      emoji: item.emoji || product?.emoji || '📦',
      aisle: item.aisle || product?.aisle || 'Aisle pending',
      shelf: item.shelf || product?.shelf || 'Shelf pending',
    };
  }
}
