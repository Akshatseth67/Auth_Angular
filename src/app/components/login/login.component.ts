import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { UserStoreService } from 'src/app/services/user-store.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  type: string = 'password';
  eyeIcon: string = 'fa-eye-slash';
  loginform!: FormGroup;
  constructor(private fb: FormBuilder, private service: AuthService,private route:Router,private userservie:UserStoreService) { }

  ngOnInit(): void {
    this.loginform = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]

    })
  }

  hideshowPass() {
    if (this.type == 'text') {
      this.eyeIcon = 'fa-eye-slash';
      this.type = 'password';
    }
    else {
      this.eyeIcon = 'fa-eye';
      this.type = 'text';
    }
  }

  OnSubmit() {
    if (this.loginform.valid) {
      this.service.login(this.loginform.value).subscribe({
        next: (res) => {
          if(res.accessToken && res.refreshToken){
            alert('Login Successfull');
          }
          debugger;
          this.service.storeToken(res.accessToken);
          this.service.storeRefreshToken(res.refreshToken);
          this.loginform.reset();
          let tokenPayload = this.service.decodeToken();
          this.userservie.setFullNameForStore(tokenPayload.unique_name);
          this.userservie.setRoleForStore(tokenPayload.role);
          console.log(this.userservie.getFullNameFromStore(),this.userservie.getRoleFromStore());
          this.route.navigate(['dashboard']);
        },
        error: (error) => {
          alert(error?.error.message);
        }
      });
    }
    else {
      alert('form is invalid!');
    }
  }
}
