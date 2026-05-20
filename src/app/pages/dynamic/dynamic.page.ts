import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-dynamic-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './dynamic.page.html',
  styleUrl: './dynamic.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class DynamicPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Dynamic Store View');
  }
}
