import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { ActivatedRoute } from '@angular/router';
import { first } from 'rxjs/operators';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Comentarios } from 'src/app/Modelo/Comentarios';
import { Posts } from '../Modelo/Posts';
import { Users } from '../Modelo/Users';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-show-comentarios',
  templateUrl: './show-comentarios.component.html',
  styleUrls: ['./show-comentarios.component.css']
})
export class ShowComentariosComponent implements OnInit {
  //getid = '';
  comentarios: any;
  users:Users[] | any;
  posts:Posts[] | any;
  id: any;
  iControl: any;
  loginbtn:boolean;
  logoutbtn:boolean;

  constructor(private apiService: ApiService, private route: ActivatedRoute, private router: Router) {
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
    let id: any = this.route.snapshot.params['id'];
    this.mostrarComentarios(id);
  }

  private changeName(name: boolean): void {

    this.logoutbtn = name;
    this.loginbtn = !name;

  }

  mostrarComentarios(id: number){
    this.apiService.getComentarios().subscribe(

      response => {
        let comentariosbuenos: any[] = [];

        const { comentarios } = response;

        this.comentarios = comentarios;
        for (let r of response.comentarios) {
          if(r.posts_id == id){
            comentariosbuenos.push(r);
          }

        }
        console.log(comentariosbuenos);
        this.comentarios = comentariosbuenos;
      }
    );

  }

  deleteComentario(id:any, iControl:any) {
    if(window.confirm("Desea eliminar el post?")){
      this.apiService.deleteComentario(id).subscribe( res => {
        console.log(res);
        this.users.splice(iControl,1);
        Swal.fire(
          'Good job!',
          'You have deleted a comentario!',
          'success'
        )
      });
      window.location.href = window.location.href;

    }
  }

  isAdmin() {
    return this.apiService.isAdmin();
   }

   isModerador() {
    return this.apiService.isModerador();
   }


}
