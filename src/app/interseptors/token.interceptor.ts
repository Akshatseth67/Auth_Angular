import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { catchError, Observable, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { TokenApiModel } from '../models/token-api.modal';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {

  constructor(private service: AuthService, private route: Router) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const myToken = this.service.getToken();

    if (myToken) {
      request = request.clone({
        setHeaders: { Authorization: `Bearer ${myToken}` }
      })
    }

    return next.handle(request).pipe(
      catchError((err: any) => {
        if (err instanceof HttpErrorResponse) {
          if (err.status === 401) {
            // alert("Token is expired, Please login again");
            // this.route.navigate(['login']);
            return this.handleUnAuthorizedError(request,next);
          }
        }
        // Return the error properly
        return throwError(() => new Error("Some other error occurred"));
      })
    );
  }

  handleUnAuthorizedError(req: HttpRequest<any>, next: HttpHandler) {
    let model = new TokenApiModel();
    debugger;
    model.accessToken = this.service.getToken()!;
    model.refreshToken = this.service.getRefreshToken()!;
    return this.service.renewToken(model)
      .pipe(
        switchMap((data: TokenApiModel) => {
          this.service.storeRefreshToken(data.refreshToken);
          this.service.storeToken(data.accessToken);
          req = req.clone({
            setHeaders: { Authorization: `Bearer ${data.accessToken}` }
          })
          return next.handle(req);
        }),
        catchError((err)=>{
          return throwError(()=>{
             alert("Token is expired, Please login again");
            this.route.navigate(['login']);
          })
        })
      )
  }
}
