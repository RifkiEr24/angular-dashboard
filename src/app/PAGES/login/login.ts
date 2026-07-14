import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly fb = inject(FormBuilder);

  showPassword = false;
  submitted = false;

  form = this.fb.nonNullable.group({
    phone: ['', [Validators.required, Validators.pattern(/^\d{8,15}$/)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  get phone() {
    return this.form.controls.phone;
  }

  get password() {
    return this.form.controls.password;
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    console.log('Login submitted:', this.form.getRawValue());
  }
}
