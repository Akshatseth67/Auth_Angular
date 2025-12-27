import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl:string='https://localhost:7215/api/User/';

  constructor(private http:HttpClient) { }

  GetUser(){
   return this.http.get<any>(this.baseUrl+'GetUser');
  }
}
