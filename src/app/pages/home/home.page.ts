import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [SiteFooterComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class HomePage implements OnInit {
  constructor(
    private readonly title: Title,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('AisleWise');
  }

  goToLogin(): void {
    this.router.navigateByUrl('/login');
  }
}
