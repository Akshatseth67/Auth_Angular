import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { UserStoreService } from 'src/app/services/user-store.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  public user: any = [];
  public fullName: string = "";
  public role:string="";
  constructor(private service: AuthService, private route: Router, private apiService: ApiService,public userstore:UserStoreService) { }

  ngOnInit(): void {
    this.GetUserList();
    this.userstore.getFullNameFromStore()
    .subscribe(val=>{
      let fullNameFromToken = this.service.getFullNameFromToken();
      this.fullName = val || fullNameFromToken;
    });

    this.userstore.getRoleFromStore().subscribe(val=>{
      let roleFromToken = this.service.getRoleFromToken();
      this.role = val || roleFromToken;
    });
  }

  Logout() {
    this.route.navigate(['/login']);
    localStorage.clear();
  }

  GetUserList() {
    this.apiService.GetUser().subscribe({
      next: (res) => {
        this.user = res;
      },
      error: error => {
        alert(error.error.message);
      }
    })
  }


}
