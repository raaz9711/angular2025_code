import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Auth Interceptor called');
  // You can modify the request here if needed
  // logging the request URL
  console.log(`Request URL: ${req.url}`);
  console.log(`Request Method: ${req.method}`);
 console.log(`Request Headers: ${JSON.stringify(req.headers)}`);

  const modifiedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer YOUR_TOKEN_HERE`
    }
  });
  return next(modifiedReq);
};

export function loggingInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
 console.log('Logging Interceptor called');
  console.log(req.url);
  return next(req);
}