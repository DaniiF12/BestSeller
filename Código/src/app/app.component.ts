import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'bestseller';
  user: any;
  photo: any;

  loginbtn:boolean;
  logoutbtn:boolean;

  constructor(private dataService: ApiService, private router:Router) {

    dataService.getLoggedInName.subscribe(name => this.changeName(name));

    sessionStorage.setItem('autenticado', '0');
    sessionStorage.setItem('status', '0');

    if(this.dataService.isLoggedIn())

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

ngOnInit(): void {
  //this.getUser(this.id);
  this.dataService.getUsers().subscribe( respuesta => {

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

  return this.dataService.isLoggedIn();

}

private changeName(name: boolean): void {

  this.logoutbtn = name;
  this.loginbtn = !name;

}

logout()

{

  this.dataService.deleteToken();
  window.location.href = "/login";
  //
  alert('Has cerrado sesión correctamente');

}

isAdmin(): boolean {
  return this.dataService.isAdmin();
}

isModerador(): boolean {
  return this.dataService.isModerador();
}



}
