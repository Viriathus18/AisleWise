import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../shared/models/product.model';
import { ProductCatalogService } from '../../shared/services/product-catalog.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Input() index = 0;
  @Output() selected = new EventEmitter<Product>();
  @Output() addToCart = new EventEmitter<Product>();

  constructor(private readonly catalog: ProductCatalogService) {}

  discountedPrice(product: Product): number {
    return this.catalog.discountedPrice(product);
  }

  formatPrice(value: number): string {
    return `₹${value.toLocaleString('en-IN')}`;
  }
}
