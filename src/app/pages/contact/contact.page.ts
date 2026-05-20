import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class ContactPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Contact Us');
  }
}
