import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewEncapsulation, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { Router } from '@angular/router';

type SignupField = 'fullname' | 'email' | 'role' | 'password' | 'confirmPassword' | 'answer1' | 'answer2';
type UserRole = 'manager' | 'staff' | 'customer';

interface StoredUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  verified: boolean;
  verificationMethod: 'otp' | 'security-questions';
  securityAnswers?: {
    birthPlace: string;
    favouriteMovie: string;
  };
}

const USERS_STORAGE_KEY = 'aislewiseUsers';

function passwordsMatch(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value as string | undefined;
  const confirmPassword = control.get('confirmPassword')?.value as string | undefined;

  if (!password || !confirmPassword || password === confirmPassword) {
    return null;
  }

  return { passwordMismatch: true };
}

@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SiteFooterComponent, PageHeaderComponent],
  templateUrl: './signup.page.html',
  styleUrl: './signup.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class SignupPage implements OnInit {
  private readonly fb = inject(FormBuilder);

  showPassword = false;
  showConfirmPassword = false;
  submitted = false;
  statusType: 'success' | 'error' | '' = '';
  statusText = '';

  readonly signupForm = this.fb.nonNullable.group(
    {
      fullname: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/[A-Z]/),
          Validators.pattern(/[a-z]/),
          Validators.pattern(/[0-9]/),
          Validators.pattern(/[^A-Za-z0-9]/),
        ],
      ],
      confirmPassword: ['', [Validators.required]],
      answer1: ['', [Validators.required, Validators.minLength(2)]],
      answer2: ['', [Validators.required, Validators.minLength(2)]],
    },
    { validators: passwordsMatch },
  );

  constructor(
    private readonly title: Title,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.title.setTitle('Signup');
    this.updateSecretAnswerValidators(this.signupForm.controls.role.value);
    this.signupForm.controls.role.valueChanges.subscribe((role) => {
      this.updateSecretAnswerValidators(role);
    });
  }

  passwordRules = {
    upper: /[A-Z]/,
    lower: /[a-z]/,
    number: /[0-9]/,
    special: /[^A-Za-z0-9]/,
  };

  get passwordValue(): string {
    return this.signupForm.controls.password.value;
  }

  get isCustomerRole(): boolean {
    return this.signupForm.controls.role.value === 'customer';
  }

  shouldShowError(field: SignupField): boolean {
    const control = this.signupForm.controls[field];
    return control.invalid && (control.touched || this.submitted);
  }

  fieldClass(field: SignupField): Record<string, boolean> {
    const control = this.signupForm.controls[field];
    const showState = control.touched || this.submitted;
    const hasMismatch = field === 'confirmPassword' && this.signupForm.hasError('passwordMismatch');

    return {
      'field-error-state': showState && (control.invalid || hasMismatch),
      'field-valid-state': showState && control.valid && !hasMismatch,
    };
  }

  errorFor(field: SignupField): string {
    if (field === 'confirmPassword' && this.signupForm.hasError('passwordMismatch')) {
      const confirmPassword = this.signupForm.controls.confirmPassword;
      return confirmPassword.touched || this.submitted ? 'Passwords do not match.' : '';
    }

    if (!this.shouldShowError(field)) {
      return '';
    }

    const control = this.signupForm.controls[field];

    if (control.hasError('required')) {
      return 'This field is required.';
    }

    if (control.hasError('email')) {
      return 'Enter a valid email address.';
    }

    if (field === 'password') {
      return 'Password must meet all strength rules.';
    }

    return 'Enter at least 2 characters.';
  }

  togglePassword(field: 'password' | 'confirmPassword'): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
      return;
    }

    this.showConfirmPassword = !this.showConfirmPassword;
  }

  submit(): void {
    this.submitted = true;
    this.statusType = '';
    this.statusText = '';
    this.signupForm.markAllAsTouched();

    if (this.signupForm.invalid) {
      this.statusType = 'error';
      this.statusText = 'Please fix the highlighted fields before sending your request.';
      return;
    }

    const form = this.signupForm.getRawValue();
    const users = this.getStoredUsers();
    const normalizedEmail = form.email.trim().toLowerCase();

    if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) {
      this.statusType = 'error';
      this.statusText = 'An account with this email already exists.';
      return;
    }

    const user: StoredUser = {
      name: form.fullname.trim(),
      email: normalizedEmail,
      password: form.password,
      role: form.role as UserRole,
      verified: form.role === 'customer' ? false : true,
      verificationMethod: form.role === 'customer' ? 'otp' : 'security-questions',
    };

    if (form.role !== 'customer') {
      user.securityAnswers = {
        birthPlace: form.answer1.trim(),
        favouriteMovie: form.answer2.trim(),
      };
    }

    users.push(user);

    this.saveStoredUsers(users);
    this.statusType = 'success';
    this.statusText =
      form.role === 'customer'
        ? 'Account created. Continue to the OTP page to verify your email.'
        : 'Access request sent. You can now log in with this account.';

    window.setTimeout(() => {
      if (form.role === 'customer') {
        this.router.navigate(['/verify-otp'], { queryParams: { email: normalizedEmail } });
        return;
      }

      this.router.navigateByUrl('/login');
    }, 1200);
  }

  private getStoredUsers(): StoredUser[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    try {
      const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]') as Partial<StoredUser>[];
      return users.filter((user): user is StoredUser => {
        return (
          typeof user.name === 'string' &&
          typeof user.email === 'string' &&
          typeof user.password === 'string' &&
          (user.role === 'manager' || user.role === 'staff' || user.role === 'customer')
        );
      });
    } catch {
      return [];
    }
  }

  private saveStoredUsers(users: StoredUser[]): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    }
  }

  private updateSecretAnswerValidators(role: string): void {
    const validators = role === 'customer' ? [] : [Validators.required, Validators.minLength(2)];
    const answer1 = this.signupForm.controls.answer1;
    const answer2 = this.signupForm.controls.answer2;

    answer1.setValidators(validators);
    answer2.setValidators(validators);
    answer1.updateValueAndValidity({ emitEvent: false });
    answer2.updateValueAndValidity({ emitEvent: false });
  }
}
