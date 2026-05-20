import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

const htmlRoutes = new Map<string, string>([
  ['index.html', '/home'],
  ['aboutus.html', '/about'],
  ['about.html', '/about'],
  ['Contactus.html', '/contact'],
  ['contactus.html', '/contact'],
  ['contact.html', '/contact'],
  ['login.html', '/login'],
  ['signup.html', '/signup'],
  ['forget.html', '/forgot-password'],
  ['admin.html', '/admin'],
  ['customer.html', '/customer'],
  ['storemanager.html', '/store-manager'],
  ['storestaff.html', '/store-staff'],
  ['inventory.html', '/inventory'],
  ['inventoryupdate.html', '/inventory-update'],
  ['productupdate.html', '/product-update'],
  ['notifications.html', '/notifications'],
  ['notificationhistory.html', '/notification-history'],
  ['fifo.html', '/fifo'],
  ['expirythreshold.html', '/expiry-threshold'],
  ['historical.html', '/historical'],
  ['stockcontrol.html', '/stock-control'],
  ['map.html', '/map'],
  ['aislemanager.html', '/aisle-manager'],
  ['dynamic.html', '/dynamic'],
  ['pos.html', '/pos'],
  ['/', '/home'],
]);

@Injectable({ providedIn: 'root' })
export class PageNavigationService {
  constructor(private readonly router: Router) {}

  navigateFromUrl(url: string): boolean {
    const hashRoute = url.match(/(?:^|\/)#\/([^?#]+)/);
    if (hashRoute?.[1]) {
      this.router.navigateByUrl(`/${hashRoute[1]}`);
      return true;
    }

    const normalized = url.split('?')[0].split('#')[0];
    const route = htmlRoutes.get(normalized) ?? htmlRoutes.get(normalized.replace(/^.*\//, ''));

    if (!route) {
      return false;
    }

    this.router.navigateByUrl(route);
    return true;
  }
}
