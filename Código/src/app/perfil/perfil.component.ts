import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Users } from 'src/app/Modelo/Users';
import { ApiService } from 'src/app/api.service';
import { first, Observable } from 'rxjs';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { Deseos } from '../Modelo/Deseos';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {

  name: any;
  email: any;
  user: any;
  photo: any;
  id: any;
  deseos:Deseos[] | any;
  url = '';
  angForm: FormGroup;

  Error: boolean = false;
  
  loginbtn:boolean;
  logoutbtn:boolean;

  userForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    photo: new FormControl('')
  });


  toggle = false;

  constructor(public apiService:ApiService, private router:Router,private fb: FormBuilder) {

    this.angForm = this.fb.group({
      titulo: ['', [Validators.required]]
    });

    apiService.getLoggedInName.subscribe(name => this.changeName(name));

    sessionStorage.setItem('autenticado', '0');
    sessionStorage.setItem('status', '0');

    if(this.apiService.isLoggedIn())

    {

      console.log("loggedin");
      this.loginbtn=false;
      this.logoutbtn=true
      //
      sessionStorage.removeItem('autenticado');
      sessionStorage.setItem('autenticado', '1');

    }

    else{

      this.loginbtn=true;
      this.logoutbtn=false

    }

   }

   private changeName(name: boolean): void {

    this.logoutbtn = name;
    this.loginbtn = !name;
  
  }

  logout()

{

  this.apiService.deleteToken();
  window.location.href = "/login";
  //
  alert('Has cerrado sesión correctamente');

}

  ngOnInit(): void {
    //this.getUser(this.id);
    this.apiService.getUsers().subscribe( respuesta => {

      for (let user of respuesta.users) {
        if ( user.email == localStorage.getItem('token') ) {
          this.user = user;          
        }
      }
      console.log(respuesta);
      console.log(this.user);     

    });

  }

  isAutenticado(): boolean {

    return this.apiService.isLoggedIn();

  }


  get titulo() {
    return this.angForm.get('titulo');
  }

  isShowDiv = true;

  toggleDisplayDiv() {
    this.isShowDiv = !this.isShowDiv;
  }

  selectFile(event: any) {
    if (event.target.files) {
      var reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event:any) => {
        this.user.photo = event.target.result;
      }
    }
  }


  editar() {

    this.apiService.editar(this.user).subscribe(
      respuesta => {
        Swal.fire(
          'Good job!',
          'User Edited!',
          'success'
        )
        console.log(respuesta);
      },(error) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'You need to select one user!'
        })
         console.error(error);
      }
    )
  }


}
