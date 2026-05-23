import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user.service';

export const authGuard: CanActivateFn = (route) => {
  const userService = inject(UserService);
  const router = inject(Router);

  if (!userService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  const role = userService.getRole();
  const url = route.url[0]?.path;

  if (url === 'admin-dashboard' && role !== 'admin') {
    router.navigate(['/user-dashboard']);
    return false;
  }

  return true;
};
