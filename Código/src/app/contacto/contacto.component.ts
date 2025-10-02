import { Component, OnInit, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})

export class ContactoComponent implements OnInit {

  angForm: FormGroup;

  Error: boolean = false;


  constructor(private fb: FormBuilder,private dataService: ApiService,private router:Router) {
    

    this.angForm = this.fb.group({
      email: ['', [Validators.required, Validators.minLength(5), Validators.email]],
      name: ['', Validators.required],
      message: ['', Validators.required]
    });

}

ngOnInit() {}



postdata(angForm1:any)
{

  if (angForm1.value.email == '' || angForm1.value.message == '' || angForm1.value.name == '') {
    this.Error = true;
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'User name, email, or message is incorrect!',
    })
  }
  else {
  this.dataService.submitticket(angForm1.value.name,angForm1.value.email,angForm1.value.message)
    .pipe(first())
    .subscribe(
      data => {
        Swal.fire(
          'Good job!',
          'You have submited a ticket!',
          'success'
        )
        this.router.navigate(['contacto']);
        this.angForm.reset();
      },
      error => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'User name, email, or message is incorrect!',
        })
        console.log('Error al enviar');
    });
  }

}


get email() {
  return this.angForm.get('email');
}

get name() {
  return this.angForm.get('name');
}

get message(){
  return this.angForm.get('message');
}

}
