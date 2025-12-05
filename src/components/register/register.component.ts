
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RegisterComponent {
  authService = inject(AuthService);
  router = inject(Router);
  // Fix: Explicitly type FormBuilder to resolve 'unknown' inference issue
  fb: FormBuilder = inject(FormBuilder);

  errorMessage = signal<string | null>(null);
  loading = signal(false);

  registerForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['buyer', Validators.required] // 'buyer' or 'seller'
  });

  async onSubmit(): Promise<void> {
    if (this.registerForm.valid) {
      this.loading.set(true);
      this.errorMessage.set(null);
      const { username, email, password, role } = this.registerForm.getRawValue();

      if (username && email && password && role) {
        const success = await this.authService.register(username, password, email, role as 'buyer' | 'seller');
        this.loading.set(false);
        if (success) {
          this.router.navigate(['/']); // Redirect to home or marketplace after registration
        } else {
          this.errorMessage.set('Registration failed. Username might be taken.');
        }
      }
    } else {
      this.errorMessage.set('Please fill in all required fields correctly.');
    }
  }
}