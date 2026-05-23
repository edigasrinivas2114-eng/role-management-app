import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, MatSnackBarModule, MatIconModule,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm: FormGroup;
  hidePassword = true;
  loginError = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      role:     ['', Validators.required],
    });

    // Redirect if already logged in
    const session = this.userService.getSession();
    if (session) {
      this.router.navigate([session.role === 'admin' ? '/admin-dashboard' : '/user-dashboard']);
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    const { username, password, role } = this.loginForm.value;
    const success = this.userService.login(username, password, role);
    if (success) {
      this.loginError = false;
      this.snackBar.open('Login successful!', '', { duration: 2000 });
      this.router.navigate([role === 'admin' ? '/admin-dashboard' : '/user-dashboard']);
    } else {
      this.loginError = true;
      this.snackBar.open('Invalid credentials. Please try again.', 'Dismiss', {
        duration: 3000, panelClass: ['snack-error'],
      });
    }
  }
}
