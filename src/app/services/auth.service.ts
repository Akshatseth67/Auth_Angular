import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { TokenApiModel } from '../models/token-api.modal';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl: string = 'https://localhost:7215/api/User/';
  private userPayload:any;
  constructor(private http: HttpClient) {
     
  }

  signUp(forms: any) {
    return this.http.post<any>(this.baseUrl + 'register', forms);
  }

  login(userObj: any) {
    return this.http.post<any>(this.baseUrl + 'authenticate', userObj);
  }

  storeToken(tokeValue: string) {
    localStorage.setItem('token', tokeValue)
  }

  getToken() {
    return localStorage.getItem('token');
  }

  storeRefreshToken(tokeValue: string) {
    localStorage.setItem('refreshToken', tokeValue)
  }

  getRefreshToken() {
    return localStorage.getItem('refreshToken');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  decodeToken() {
    const jwtHelper = new JwtHelperService();
    const token = this.getToken()!;
    console.log(jwtHelper.decodeToken(token));
    return jwtHelper.decodeToken(token);
  }

  getFullNameFromToken(){
    this.userPayload = this.decodeToken();
    if(this.userPayload)
      return this.userPayload.unique_name;
  }

  getRoleFromToken(){
    this.userPayload = this.decodeToken();
    if(this.userPayload)
      return this.userPayload.role;
  }
renewToken(tokenApi:TokenApiModel){
  return this.http.post<any>(this.baseUrl+'refresh',tokenApi);
}  
}
