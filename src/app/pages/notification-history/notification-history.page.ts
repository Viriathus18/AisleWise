import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-notification-history-page',
  standalone: true,
  templateUrl: './notification-history.page.html',
  styleUrl: './notification-history.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class NotificationHistoryPage implements OnInit {
  constructor(private readonly title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Notification History');
  }
}
