import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-forgot-password-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './forgot-password.page.html',
  styleUrl: './forgot-password.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class ForgotPasswordPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Forgot Password');
  }
}
