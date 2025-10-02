import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent implements OnInit {

  angForm: FormGroup;

  Error: boolean = false;

constructor(private fb: FormBuilder,private dataService: ApiService,private router:Router) {

  this.angForm = this.fb.group({
    email: ['', [Validators.required,Validators.minLength(5), Validators.email]],
    password: ['', Validators.required]
  });

}

ngOnInit() {}

postdata(angForm1: any) {

  this.dataService.userlogin(angForm1.value.email,angForm1.value.password)
  .pipe(first())
  .subscribe(
  data => {

    Swal.fire(
      'Good job!',
      'You have an account!',
      'success'
    )
  const redirect = this.dataService.redirectUrl ? this.dataService.redirectUrl : '/inicio';
  this.router.navigate([redirect]);
  },
  error => {
  //User name or password is incorrect
  this.Error = true;
  Swal.fire({
    icon: 'error',
    title: 'Oops...',
    text: 'User name or password is incorrect!',
    footer: '<a href="registro">Do you have an account?</a>'
  })
  });
  }


  get email() { return this.angForm.get('email'); }
  get password() { return this.angForm.get('password'); }
}
