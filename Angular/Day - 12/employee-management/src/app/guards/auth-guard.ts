import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);

  const router = inject(Router);

  const user = authService.getUser();

  const requiredRole = route.data['role'];

  if (!user) {

    return router.createUrlTree(['/login']);

  }

  if (requiredRole && user.role !== requiredRole) {

    return router.createUrlTree(['/unauthorized']);

  }

  return true;

};
