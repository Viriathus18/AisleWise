import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './inventory.page.html',
  styleUrl: './inventory.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class InventoryPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Inventory');
  }
}
