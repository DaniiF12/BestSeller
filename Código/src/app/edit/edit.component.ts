
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, Validators, NgForm } from '@angular/forms';
import { first } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import Swal from 'sweetalert2';

@Component({
selector: 'app-edit',
templateUrl: './edit.component.html',
styleUrls: ['./edit.component.css']
})

export class EditComponent implements OnInit {

  angForm: FormGroup;
  Error: boolean = false;


  constructor(private fb: FormBuilder,private dataService: ApiService,private router:Router) {

  this.angForm = this.fb.group({
    email: ['', [Validators.required,Validators.minLength(1), Validators.email]],
    name: ['', Validators.required]

  });

}

ngOnInit() {
}

postdata(angForm1:any)
{
  if (angForm1.value.email == '' || angForm1.value.name == '') {
    this.Error = true;
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'You need to select one user!'
    })
  }
  else {
  this.dataService.updateUser(angForm1.value.email)
  .pipe(first())
  .subscribe(
    data => {
    this.router.navigate(['listar']);

    },

  error => {

  });

}
}

get email() {
  return this.angForm.get('email');
}

get name() {
  return this.angForm.get('name');
}

}
