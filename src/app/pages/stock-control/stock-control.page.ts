import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-stock-control-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './stock-control.page.html',
  styleUrl: './stock-control.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class StockControlPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Stock Control');
  }
}
