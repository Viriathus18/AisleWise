import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './admin.page.html',
  styleUrl: './admin.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class AdminPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Admin Dashboard');
  }
}
