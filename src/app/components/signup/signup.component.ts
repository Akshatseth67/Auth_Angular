import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { validateHeaderName } from 'http';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {

  type: string = 'password';
  eyeIcon: string = 'fa-eye-slash';
  signupform!: FormGroup;
  constructor(private fb: FormBuilder, private service: AuthService,private router:Router) { }

  ngOnInit(): void {
    this.signupform = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', Validators.required],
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

  submitform() {
    if (this.signupform.valid) {
      this.service.signUp(this.signupform.value).subscribe({

        next: (res) => {
          debugger;
          alert(res.message);
          this.signupform.reset();
          this.router.navigate(['login']);
        },
        error: (error) => {
          alert(error?.error.message);
        }
      })
    }
    else {

    }
  }

}
