
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  authService = inject(AuthService);
  router = inject(Router);
  // Fix: Explicitly type FormBuilder to resolve 'unknown' inference issue
  fb: FormBuilder = inject(FormBuilder);

  errorMessage = signal<string | null>(null);
  loading = signal(false);

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  async onSubmit(): Promise<void> {
    if (this.loginForm.valid) {
      this.loading.set(true);
      this.errorMessage.set(null);
      const { username, password } = this.loginForm.getRawValue();

      if (username && password) {
        const success = await this.authService.login(username, password);
        this.loading.set(false);
        if (success) {
          this.router.navigate(['/']);
        } else {
          this.errorMessage.set('Invalid username or password.');
        }
      }
    } else {
      this.errorMessage.set('Please fill in all required fields.');
    }
  }
}