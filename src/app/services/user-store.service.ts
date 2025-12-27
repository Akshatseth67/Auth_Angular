import { Injectable } from '@angular/core';
import { tick } from '@angular/core/testing';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserStoreService {
// This service is basically used to show the name of the loggedin user in the dashboard.
  private role$ = new BehaviorSubject<string>("");
  private fullName$ = new BehaviorSubject<string>("");    // this is used when you have to make an observable variable.

  constructor() { }

  public getRoleFromStore(){
    return this.role$.asObservable();
  }

  public setRoleForStore(role:string){
     this.role$.next(role);
  }

  public getFullNameFromStore(){
    return this.fullName$.asObservable();
  }

  public setFullNameForStore(fullName:string){
     this.fullName$.next(fullName);
  }

}
