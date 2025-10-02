import { Component } from '@angular/core';
import { Comentarios } from '../Modelo/Comentarios';
import { ApiService } from '../api.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Blog } from '../Modelo/Blog';

@Component({
  selector: 'app-moderador',
  templateUrl: './moderador.component.html',
  styleUrls: ['./moderador.component.css']
})
export class ModeradorComponent {


  comentarios:Comentarios[] | any;
  id: any;
  comentario: any;
  entradas:Blog[] | any;
  entrada: any;




  constructor(public apiService:ApiService, private router:Router) {

   }

  ngOnInit(): void {
    this.getComentarios();
    this.getEntradas();
  }


  getComentarios(){
    this.apiService.getComentarios().subscribe(response => {
      const { comentarios } = response
      this.comentarios = comentarios;
    });
  }

  getEntradas(){
    this.apiService.getEntradas().subscribe(response => {
      const { entradas } = response
      this.entradas = entradas;
    });
  }



  deleteComentario(id:any, iControl:any) {
    if(window.confirm("Desea eliminar el comentario?")){
      this.apiService.deleteComentario(id).subscribe( res => {
        console.log(res);
        this.comentarios.splice(iControl,1);
        Swal.fire(
          'Good job!',
          'You have deleted a comentario!',
          'success'
        )
        this.getComentarios();
      });
    }
  }

  deleteEntrada(id:any, iControl:any) {
    if(window.confirm("Desea eliminar la entrada?")){
      this.apiService.deleteEntrada(id).subscribe( res => {
        console.log(res);
        this.entradas.splice(iControl,1);
        Swal.fire(
          'Good job!',
          'You have deleted a entrada!',
          'success'
        )
        this.getEntradas();
      });
    }
  }



  isModerador() {
    return this.apiService.isModerador();
   }


}
