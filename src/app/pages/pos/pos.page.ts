import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-pos-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './pos.page.html',
  styleUrl: './pos.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class PosPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('POS Upload');
  }
}
