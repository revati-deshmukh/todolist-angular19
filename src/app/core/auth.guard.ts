import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const user = sessionStorage.getItem('user');

  if (user) {
    return true; // ✅ logged in
  } else {
    router.navigate(['/login']); // 🚫 redirect if not logged in
    return false;
  }
};
