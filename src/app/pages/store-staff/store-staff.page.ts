import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-store-staff-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './store-staff.page.html',
  styleUrl: './store-staff.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class StoreStaffPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Store Staff');
  }
}
