import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from './auth.service';
import { inject } from '@angular/core';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  if (!req.headers.has('Content-Type') && !(req.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  return next(req.clone({ setHeaders: headers }));
};
