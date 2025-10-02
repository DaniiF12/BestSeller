import { Component, OnInit, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import Swal from 'sweetalert2';

@Component({
selector: 'app-add-post',
templateUrl: './add-post.component.html',
styleUrls: ['./add-post.component.css']
})

export class AddPostComponent implements OnInit {

  angForm: FormGroup;

  Error: boolean = false;

  url = '';


  constructor(private fb: FormBuilder,private dataService: ApiService,private router:Router) {

    this.angForm = this.fb.group({
      title: ['', Validators.required],
      photo: ['', Validators.required],
      marca: ['', Validators.required],
      tipo: ['', Validators.required],
      nota: ['', Validators.required]

    });

}

ngOnInit() {}

postdata(angForm1:any)
{

  if (angForm1.value.title == '' || angForm1.value.photo == '' || angForm1.value.marca == '' || angForm1.value.tipo == '' || angForm1.value.nota == '') {
    this.Error = true;
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algún campo es incorrecto incorrecto!',
      footer: '<a href="galeria">Ver todos los artículos</a>'
    })
  }
  else if (angForm1.value.nota >10) {
    this.Error = true;
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'La nota tiene que estar entre 0 y 10!',
      footer: '<a href="galeria">Ver todos los artículos</a>'
    })
  }
  else {
  this.dataService.postregistration(angForm1.value.title,this.url,angForm1.value.marca,angForm1.value.tipo,angForm1.value.nota)
    .pipe(first())
    .subscribe(
      data => {
        Swal.fire(
          'Good job!',
          'You have added a Clothe!',
          'success'
        )
        this.router.navigate(['dashboard']);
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

get title() {
  return this.angForm.get('title');
}

get photo(){
  return this.angForm.get('photo');
}

get marca(){
  return this.angForm.get('marca');
}

get tipo(){
  return this.angForm.get('tipo');
}

get nota(){
  return this.angForm.get('nota');
}


}
