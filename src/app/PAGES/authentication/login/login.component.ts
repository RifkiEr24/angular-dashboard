import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '@api/auth/auth.service';
import { HelperService } from '@core/services/helper.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})


export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly helper = inject(HelperService);

  showPassword = false;
  submitted = false;
  loading = false;

  form = this.fb.nonNullable.group({
    phone: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  get phone() {
    return this.form.controls.phone;
  }

  get password() {
    return this.form.controls.password;
  }


  async onSubmit() {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.helper.showLoading('Signing in...');

    try {
      const res = await this.auth.post_login(this.form.getRawValue());

      if (res?.access_token) {
        this.helper.routerLink('/dashboard');
      } else {
        this.helper.showPopup('error', 'Login failed', 'Invalid phone number or password.', true);
      }
    } catch (err: any) {
      this.helper.showPopup('error', 'Login failed', err?.message ?? 'Something went wrong. Please try again.', true);
    } finally {
      this.loading = false;
      this.helper.dismissLoading();
    }
  }
}
