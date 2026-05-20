import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewEncapsulation, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

interface StoredUser {
  email: string;
  role: string;
  verified?: boolean;
}

const USERS_STORAGE_KEY = 'aislewiseUsers';

@Component({
  selector: 'app-verify-otp-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageHeaderComponent, SiteFooterComponent],
  templateUrl: './verify-otp.page.html',
  styleUrl: './verify-otp.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class VerifyOtpPage implements OnInit {
  private readonly fb = inject(FormBuilder);

  readonly otpForm = this.fb.nonNullable.group({
    otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  email = '';
  submitted = false;
  statusType: 'success' | 'error' | '' = '';
  statusText = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly title: Title,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('Verify OTP');
    this.email = this.route.snapshot.queryParamMap.get('email') || '';
  }

  verify(): void {
    this.submitted = true;
    this.statusType = '';
    this.statusText = '';
    this.otpForm.markAllAsTouched();

    if (this.otpForm.invalid) {
      this.statusType = 'error';
      this.statusText = 'Enter the 6 digit OTP to continue.';
      return;
    }

    this.markCustomerVerified();
    this.statusType = 'success';
    this.statusText = 'Email verified. You can now log in as a customer.';

    window.setTimeout(() => {
      this.router.navigateByUrl('/login');
    }, 1000);
  }

  resendOtp(): void {
    this.statusType = 'success';
    this.statusText = 'Demo OTP resent. Use any 6 digit code for now.';
  }

  get otpError(): string {
    const otp = this.otpForm.controls.otp;

    if (!otp.invalid || (!otp.touched && !this.submitted)) {
      return '';
    }

    return otp.hasError('required') ? 'OTP is required.' : 'OTP must be 6 digits.';
  }

  private markCustomerVerified(): void {
    if (typeof localStorage === 'undefined' || !this.email) {
      return;
    }

    try {
      const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]') as StoredUser[];
      const normalizedEmail = this.email.trim().toLowerCase();
      const updatedUsers = users.map((user) => {
        if (user.role === 'customer' && user.email?.toLowerCase() === normalizedEmail) {
          return { ...user, verified: true };
        }

        return user;
      });

      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
    } catch {
      this.statusType = 'error';
      this.statusText = 'Could not update local verification state.';
    }
  }
}
