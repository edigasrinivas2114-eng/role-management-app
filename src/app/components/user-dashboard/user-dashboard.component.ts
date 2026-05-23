import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NavbarComponent } from '../navbar/navbar.component';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatPaginatorModule, MatSortModule,
    MatInputModule, MatFormFieldModule, MatCardModule,
    MatProgressSpinnerModule, MatIconModule, MatSnackBarModule,
    NavbarComponent,
  ],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss'],
})
export class UserDashboardComponent implements OnInit, AfterViewInit {
  displayedColumns = ['id', 'name', 'email', 'city'];
  dataSource = new MatTableDataSource<User>([]);
  loading = false;
  error = false;
  username = '';
  role = '';
  totalUsers = 0;
  totalCities = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private userService: UserService, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    const session = this.userService.getSession();
    this.username = session?.username ?? '';
    this.role = session?.role ?? '';
    this.loadUsers();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadUsers(): void {
    this.loading = true;
    this.error = false;
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.dataSource.data = users;
        this.totalUsers = users.length;
        this.totalCities = new Set(users.map(u => u.city)).size;
        this.loading = false;
        this.snackBar.open('Data loaded successfully', '', { duration: 2000 });
      },
      error: () => {
        this.loading = false;
        this.error = true;
        this.snackBar.open('Failed to load users', 'Retry', { duration: 4000 })
          .onAction().subscribe(() => this.loadUsers());
      },
    });
  }

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) this.dataSource.paginator.firstPage();
  }
}
