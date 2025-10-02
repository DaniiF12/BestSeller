import { Component, OnInit, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})

export class RegistroComponent implements OnInit{

  angForm: FormGroup;

  Error: boolean = false;

  url = '';


  constructor(private fb: FormBuilder,private dataService: ApiService,private router:Router) {

    this.angForm = this.fb.group({
      email: ['', [Validators.required, Validators.minLength(5), Validators.email]],
      password: ['', Validators.required, Validators.minLength(5)],
      name: ['', Validators.required],
      photo: ['', Validators.required]
    });

}

ngOnInit() {}

postdata(angForm1:any)
{

  if (angForm1.value.email == '' || angForm1.value.password == '' || angForm1.value.name == '' || angForm1.value.photo == '') {
    this.Error = true;
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'User name, email,photo, or password is incorrect!',
      footer: '<a href="login">Do you already have an account?</a>'
    })
  }
  else {
  this.dataService.userregistration(angForm1.value.name,angForm1.value.email,this.url,angForm1.value.password)
    .pipe(first())
    .subscribe(
      data => {
        Swal.fire(
          'Good job!',
          'You have created an account!',
          'success'
        )
        this.router.navigate(['login']);
      },
      error => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'User name, email,photo, or password is incorrect!',
          footer: '<a href="login">Do you alreadye have an account?</a>'
        })
        console.log('Error al registro');
    });
  }

}

selectFile(event: any) {
  if (event.target.files) {
    var reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (event:any) => {
      this.url = event.target.result;
    }
  }
}

get email() {
  return this.angForm.get('email');
}

get password() {
  return this.angForm.get('password');
}

get name() {
  return this.angForm.get('name');
}

get photo(){
  return this.angForm.get('photo');
}

}
