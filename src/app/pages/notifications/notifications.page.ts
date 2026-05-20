import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-notifications-page',
  standalone: true,
  templateUrl: './notifications.page.html',
  styleUrl: './notifications.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class NotificationsPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Notifications');
  }
}
