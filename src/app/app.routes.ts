import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';

import { HomePage } from './pages/home/home.page';
import { AboutPage } from './pages/about/about.page';
import { ContactPage } from './pages/contact/contact.page';
import { LoginPage } from './pages/login/login.page';
import { SignupPage } from './pages/signup/signup.page';
import { VerifyOtpPage } from './pages/verify-otp/verify-otp.page';
import { ForgotPasswordPage } from './pages/forgot-password/forgot-password.page';
import { AdminPage } from './pages/admin/admin.page';
import { CustomerPage } from './pages/customer/customer.page';
import { CartPage } from './pages/cart/cart.page';
import { StoreManagerPage } from './pages/store-manager/store-manager.page';
import { StoreStaffPage } from './pages/store-staff/store-staff.page';
import { InventoryPage } from './pages/inventory/inventory.page';
import { InventoryUpdatePage } from './pages/inventory-update/inventory-update.page';
import { ProductUpdatePage } from './pages/product-update/product-update.page';
import { NotificationsPage } from './pages/notifications/notifications.page';
import { NotificationHistoryPage } from './pages/notification-history/notification-history.page';
import { FifoPage } from './pages/fifo/fifo.page';
import { ExpiryThresholdPage } from './pages/expiry-threshold/expiry-threshold.page';
import { HistoricalPage } from './pages/historical/historical.page';
import { StockControlPage } from './pages/stock-control/stock-control.page';
import { MapPage } from './pages/map/map.page';
import { AisleManagerPage } from './pages/aisle-manager/aisle-manager.page';
import { DynamicPage } from './pages/dynamic/dynamic.page';
import { PosPage } from './pages/pos/pos.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: HomePage },
  { path: 'about', component: AboutPage, canActivate: [authGuard] },
  { path: 'contact', component: ContactPage, canActivate: [authGuard] },
  { path: 'login', component: LoginPage },
  { path: 'signup', component: SignupPage },
  { path: 'verify-otp', component: VerifyOtpPage },
  { path: 'forgot-password', component: ForgotPasswordPage },
  { path: 'admin', component: AdminPage, canActivate: [authGuard] },
  { path: 'customer', component: CustomerPage, canActivate: [authGuard] },
  { path: 'cart', component: CartPage, canActivate: [authGuard] },
  { path: 'store-manager', component: StoreManagerPage, canActivate: [authGuard] },
  { path: 'store-staff', component: StoreStaffPage, canActivate: [authGuard] },
  { path: 'inventory', component: InventoryPage, canActivate: [authGuard] },
  { path: 'inventory-update', component: InventoryUpdatePage, canActivate: [authGuard] },
  { path: 'product-update', component: ProductUpdatePage, canActivate: [authGuard] },
  { path: 'notifications', component: NotificationsPage, canActivate: [authGuard] },
  { path: 'notification-history', component: NotificationHistoryPage, canActivate: [authGuard] },
  { path: 'fifo', component: FifoPage, canActivate: [authGuard] },
  { path: 'expiry-threshold', component: ExpiryThresholdPage, canActivate: [authGuard] },
  { path: 'historical', component: HistoricalPage, canActivate: [authGuard] },
  { path: 'stock-control', component: StockControlPage, canActivate: [authGuard] },
  { path: 'map', component: MapPage, canActivate: [authGuard] },
  { path: 'aisle-manager', component: AisleManagerPage, canActivate: [authGuard] },
  { path: 'dynamic', component: DynamicPage, canActivate: [authGuard] },
  { path: 'pos', component: PosPage, canActivate: [authGuard] },
  { path: '**', redirectTo: 'home' },
];
