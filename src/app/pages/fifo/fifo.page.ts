import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-fifo-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './fifo.page.html',
  styleUrl: './fifo.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class FifoPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('FIFO');
  }
}
