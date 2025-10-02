import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Deseos } from 'src/app/Modelo/Deseos';
import { ApiService } from 'src/app/api.service';
import { Observable } from 'rxjs';
import { FormControl, FormGroup } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-deseos',
  templateUrl: './deseos.component.html',
  styleUrls: ['./deseos.component.css']
})

export class DeseosComponent implements OnInit {


  deseos:Deseos[] | any;
  id: any;
  name: any;
  email: any;
  user: any;
  @Input() deseo: any;


  loginbtn:any;
  logoutbtn:any;

  constructor(public apiService:ApiService, private router:Router) {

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

  ngOnInit(): void {
    this.apiService.getUsers().subscribe( respuesta => {

      for (let user of respuesta.users) {
        if ( user.email == localStorage.getItem('token') ) {
          this.user = user;
            this.getDeseo(this.user.id);
        }
      }
      console.log(respuesta);
      console.log(this.user);
    });
  }


  private changeName(name: boolean): void {

    this.logoutbtn = name;
    this.loginbtn = !name;

  }

  getDeseos(){
    this.apiService.getDeseos().subscribe(response => {
      const { deseos } = response
      this.deseos = deseos;
      console.log(this.deseos);
    });
  }


  getDeseo(id: number){
    this.apiService.getDeseos().subscribe(

      response => {
        let deseosbuenos: any[] = [];

        const { deseos } = response;

        this.deseos = deseos;
        for (let r of response.deseos) {
          if(r.user_id == id){
            deseosbuenos.push(r);
          }

        }
        console.log(deseosbuenos);
        this.deseos = deseosbuenos;
      }
    );

  }


  deleteDeseo(id:any, iControl:any) {
    if(window.confirm("Desea eliminar el deseo?")){
      this.apiService.deleteDeseo(id).subscribe( res => {
        console.log(res);
        this.deseos.splice(iControl,1);
        Swal.fire(
          'Good job!',
          'You have deleted a wish!',
          'success'
        )
        this.getDeseo(this.user.id);
      });
    }
  }

  isAdmin() {
    return this.apiService.isAdmin();
   }


}
