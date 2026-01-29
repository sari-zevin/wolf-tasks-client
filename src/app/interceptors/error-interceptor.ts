import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core'; 
import { AuthStore } from '../stores/auth.store';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const authStore = inject(AuthStore);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error) => {
      if (error.status === 401) {
        authStore.clearAuth();
        router.navigate(['/login']);
      }
      if (error.status === 403) {
        console.error('אין הרשאה לפעולה זו');
      }
      if (error.status === 500) {
        console.error('שגיאת שרת, נסה שוב מאוחר יותר');
      }
      return throwError(() => error);
    })
  );
};