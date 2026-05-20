import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewEncapsulation, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthRole, AuthService } from '../../services/auth.service';

type UserRole = AuthRole;

interface StoredUser {
  email: string;
  password: string;
  role: UserRole;
  verified?: boolean;
}

const USERS_STORAGE_KEY = 'aislewiseUsers';
const demoUsers: StoredUser[] = [
  { email: 'admin@aislewise.com', password: 'Admin123#', role: 'admin' },
  { email: 'manager@aislewise.com', password: 'Manager123#', role: 'manager' },
  { email: 'staff@aislewise.com', password: 'Staff123#', role: 'staff' },
  { email: 'customer@aislewise.com', password: 'Customer123#', role: 'customer' },
];

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SiteFooterComponent],
  templateUrl: './login.page.html',
  styleUrl: './login.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class LoginPage implements OnInit {
  private readonly fb = inject(FormBuilder);

  showPassword = false;
  submitted = false;
  authError = '';

  readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  constructor(
    private readonly title: Title,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly auth: AuthService,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('Login');
  }

  shouldShowError(controlName: 'email' | 'password'): boolean {
    const control = this.loginForm.controls[controlName];
    return control.invalid && (control.touched || this.submitted);
  }

  emailError(): string {
    const email = this.loginForm.controls.email;

    if (!this.shouldShowError('email')) {
      return '';
    }

    if (email.hasError('required')) {
      return 'Email address is required.';
    }

    return 'Enter a valid email address.';
  }

  passwordError(): string {
    if (!this.shouldShowError('password')) {
      return '';
    }

    return 'Password is required.';
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  login(): void {
    this.submitted = true;
    this.authError = '';
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      return;
    }

    const credentials = this.loginForm.getRawValue();
    const user = this.findUser(credentials.email, credentials.password);

    if (!user) {
      this.authError = 'No matching account found. Check your email and password.';
      return;
    }

    if (user.role === 'customer' && user.verified === false) {
      this.authError = 'Please verify your email OTP before logging in.';
      this.router.navigate(['/verify-otp'], { queryParams: { email: user.email } });
      return;
    }

    const routeByRole: Record<UserRole, string> = {
      admin: '/admin',
      manager: '/store-manager',
      staff: '/store-staff',
      customer: '/customer',
    };

    this.auth.startSession(user.email, user.role);
    this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') || routeByRole[user.role]);
  }

  private findUser(email: string, password: string): StoredUser | undefined {
    const normalizedEmail = email.trim().toLowerCase();
    return [...this.getStoredUsers(), ...demoUsers].find(
      (user) => user.email.toLowerCase() === normalizedEmail && user.password === password,
    );
  }

  private getStoredUsers(): StoredUser[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    try {
      const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]') as Partial<StoredUser>[];
      return users.filter((user): user is StoredUser => {
        return (
          typeof user.email === 'string' &&
          typeof user.password === 'string' &&
          (user.role === 'admin' || user.role === 'manager' || user.role === 'staff' || user.role === 'customer')
        );
      });
    } catch {
      return [];
    }
  }
}
