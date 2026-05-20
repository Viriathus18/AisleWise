import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-aisle-manager-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './aisle-manager.page.html',
  styleUrl: './aisle-manager.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class AisleManagerPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Aisle Manager');
  }
}
