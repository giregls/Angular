import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { AuthService } from './service/auth';

// Bloque l'accès aux pages protégées (admin) si l'utilisateur n'est pas connecté
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.getUser().pipe(
    take(1),
    map((user) => (user ? true : router.createUrlTree(['/login'])))
  );
};
