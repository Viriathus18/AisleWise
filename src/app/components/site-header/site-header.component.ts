import { CommonModule, Location } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './site-header.component.html',
})
export class SiteHeaderComponent {
  @Input() title = '';
  @Input() kicker = '';
  @Input() cartCount = 0;
  @Input() showSearch = false;
  @Input() searchValue = '';
  @Input() sortValue = 'default';
  @Input() showCart = true;
  @Input() showContinueShopping = false;

  @Output() searchValueChange = new EventEmitter<string>();
  @Output() sortValueChange = new EventEmitter<string>();

  constructor(
    private readonly location: Location,
    private readonly router: Router,
  ) {}

  goBack(): void {
    if (window.history.length > 1) {
      this.location.back();
      return;
    }

    this.router.navigateByUrl('/home');
  }
}
