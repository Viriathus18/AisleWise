import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-map-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './map.page.html',
  styleUrl: './map.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class MapPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Store Map');
  }
}
