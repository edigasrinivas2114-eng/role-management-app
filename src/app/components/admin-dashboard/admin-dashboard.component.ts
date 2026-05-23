import { Component, OnInit, ViewChild, AfterViewInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { NavbarComponent } from '../navbar/navbar.component';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

// ---- User Dialog Component ----
@Component({
  selector: 'app-user-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatDialogModule, MatIconModule,
  ],
  template: `
    <h2 mat-dialog-title>{{ data.mode === 'add' ? 'Add New User' : 'Edit User' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Full Name</mat-label>
          <input matInput formControlName="name" placeholder="e.g. Jane Doe" />
          <mat-error *ngIf="form.get('name')?.hasError('required')">Name is required</mat-error>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Email</mat-label>
          <input matInput formControlName="email" placeholder="e.g. jane@example.com" />
          <mat-error *ngIf="form.get('email')?.hasError('required')">Email is required</mat-error>
          <mat-error *ngIf="form.get('email')?.hasError('email')">Enter a valid email</mat-error>
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>City</mat-label>
          <input matInput formControlName="city" placeholder="e.g. Mumbai" />
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Role</mat-label>
          <mat-select formControlName="role">
            <mat-option value="user">General User</mat-option>
            <mat-option value="admin">Admin</mat-option>
          </mat-select>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="submit()">
        {{ data.mode === 'add' ? 'Add User' : 'Save Changes' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-form { display: flex; flex-direction: column; gap: 4px; padding-top: 8px; min-width: 360px; }
    .full-width { width: 100%; }
  `],
})
export class UserDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<UserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { mode: 'add' | 'edit'; user?: User }
  ) {
    this.form = this.fb.group({
      name:  [data.user?.name  ?? '', Validators.required],
      email: [data.user?.email ?? '', [Validators.required, Validators.email]],
      city:  [data.user?.city  ?? ''],
      role:  [data.user?.role  ?? 'user'],
    });
  }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.dialogRef.close(this.form.value);
  }
}

// ---- Admin Dashboard Component ----
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatFormFieldModule, MatCardModule,
    MatProgressSpinnerModule, MatIconModule, MatButtonModule,
    MatDialogModule, MatSnackBarModule, MatTabsModule,
    MatChipsModule, NavbarComponent,
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss'],
})
export class AdminDashboardComponent implements OnInit, AfterViewInit {
  displayedColumns = ['id', 'name', 'email', 'city'];
  manageColumns    = ['id', 'name', 'email', 'role', 'actions'];

  apiDataSource    = new MatTableDataSource<User>([]);
  manageDataSource = new MatTableDataSource<User>([]);

  loading = false;
  error   = false;
  username = '';
  role     = '';

  @ViewChild('apiPaginator') apiPaginator!: MatPaginator;
  @ViewChild('apiSort')      apiSort!: MatSort;
  @ViewChild('managePaginator') managePaginator!: MatPaginator;

  constructor(
    private userService: UserService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    const session = this.userService.getSession();
    this.username = session?.username ?? '';
    this.role     = session?.role ?? '';
    this.loadApiUsers();
    this.refreshManage();
  }

  ngAfterViewInit(): void {
    this.apiDataSource.paginator = this.apiPaginator;
    this.apiDataSource.sort      = this.apiSort;
    this.manageDataSource.paginator = this.managePaginator;
  }

  loadApiUsers(): void {
    this.loading = true;
    this.error   = false;
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.apiDataSource.data = users;
        this.loading = false;
        this.snackBar.open('API data loaded', '', { duration: 2000 });
      },
      error: () => {
        this.loading = false;
        this.error = true;
      },
    });
  }

  applyApiFilter(event: Event): void {
    this.apiDataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
    if (this.apiDataSource.paginator) this.apiDataSource.paginator.firstPage();
  }

  applyManageFilter(event: Event): void {
    this.manageDataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  refreshManage(): void {
    this.manageDataSource.data = this.userService.getCustomUsers();
  }

  openAddDialog(): void {
    const ref = this.dialog.open(UserDialogComponent, {
      data: { mode: 'add' },
    });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.userService.addUser(result);
        this.refreshManage();
        this.snackBar.open('User added successfully', '', { duration: 2000 });
      }
    });
  }

  openEditDialog(user: User): void {
    const ref = this.dialog.open(UserDialogComponent, {
      data: { mode: 'edit', user },
    });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.userService.updateUser(user.id, result);
        this.refreshManage();
        this.snackBar.open('User updated', '', { duration: 2000 });
      }
    });
  }

  deleteUser(user: User): void {
    if (confirm(`Delete "${user.name}"?`)) {
      this.userService.deleteUser(user.id);
      this.refreshManage();
      this.snackBar.open('User deleted', 'Undo', { duration: 3000 });
    }
  }

  get totalUsers(): number {
    return this.apiDataSource.data.length + this.manageDataSource.data.length;
  }
}
