import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-inventory-update-page',
  standalone: true,
  imports: [SiteFooterComponent, PageHeaderComponent],
  templateUrl: './inventory-update.page.html',
  styleUrl: './inventory-update.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class InventoryUpdatePage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Inventory Update');
  }
}
