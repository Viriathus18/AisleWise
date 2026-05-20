import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { CartItemView } from '../../shared/models/product.model';
import { CartService } from '../../shared/services/cart.service';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './cart.page.html',
  styleUrl: './cart.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class CartPage implements OnInit {
  items: CartItemView[] = [];
  statusMessage = 'Loading cart...';
  statusType: '' | 'success' | 'warn' = '';

  constructor(
    public readonly cart: CartService,
    private readonly title: Title,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('Cart');
    this.items = this.cart.items;
    this.cart.items$.subscribe((items) => {
      this.items = items;
    });
    this.refreshCart();
  }

  get itemCount(): number {
    return this.cart.itemCount;
  }

  get subtotal(): number {
    return this.cart.subtotal;
  }

  formatPrice(value: number): string {
    return `₹${value.toLocaleString('en-IN')}`;
  }

  async refreshCart(): Promise<void> {
    this.statusMessage = 'Loading cart...';
    this.statusType = '';
    const status = await this.cart.loadCart();

    if (status === 'success') {
      this.statusMessage = 'Synced with backend cart.';
      this.statusType = 'success';
    } else if (status === 'local') {
      this.statusMessage = 'Showing locally saved cart. Backend cart API is not reachable.';
      this.statusType = 'warn';
    } else {
      this.statusMessage = 'Your cart is empty.';
      this.statusType = '';
    }
  }

  async removeItem(productId: string): Promise<void> {
    await this.cart.removeProduct(productId);
    this.statusMessage = 'Product removed from cart.';
    this.statusType = 'success';
  }

  async checkout(): Promise<void> {
    const checkedOut = await this.cart.checkout();
    this.statusMessage = checkedOut
      ? 'Checkout successful.'
      : 'Checkout could not reach the backend. Your cart is still saved locally.';
    this.statusType = checkedOut ? 'success' : 'warn';
  }
}
