import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-historical-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './historical.page.html',
  styleUrl: './historical.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class HistoricalPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Historical Data');
  }
}
