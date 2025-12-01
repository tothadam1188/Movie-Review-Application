import {catchError, throwError} from 'rxjs';
import {HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';

export const JwtInterceptor: HttpInterceptorFn = (req, next) => {

  const isAuthRequest =
    req.url.endsWith('/api/auth/login') ||
    req.url.endsWith('/api/auth/register');

  const token = localStorage.getItem('token');

  if (token && !isAuthRequest) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {

      if (err.status === 401 && err.error?.message === "JWT expired") {
        console.warn("Token expired — logging out");

        localStorage.clear()
        window.location.reload();
      }

      return throwError(() => err);
    })
  );
};
