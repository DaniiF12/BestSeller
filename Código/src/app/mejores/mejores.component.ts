import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { Posts } from 'src/app/Modelo/Posts';
import Swal from 'sweetalert2';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-mejores',
  templateUrl: './mejores.component.html',
  styleUrls: ['./mejores.component.css']
})
export class MejoresComponent implements OnInit {


  filterSearch = '';
  ngOptions = ['Todas las prendas','Nike','Adidas','Reebok', 'New Balance'];
  ngDropdown = this.ngOptions[1];

  posts:Posts[] | any;

  constructor(private apiService: ApiService,private router:Router) {}

  ngOnInit(): void {
    this.mostrarPostsMejores();
  }

  listarPrendasform = new FormGroup({

    listarPrendas: new FormControl('', Validators.required)

  });

  mostrarPostsMejores() {
    this.apiService.getPostsMejores().subscribe(
      respuesta => {

        let pSinValidar: any[] = [];

        for (let r of respuesta.posts) {

          // Posts no validadadas por el administrador
          if (r.aprobado) {
            pSinValidar.push(r);
          }

        }

        console.log(pSinValidar);
        this.posts = pSinValidar;

      },
      (error) => {
        console.error(error);
      }
    )
  }


  comentarios(id: number){
    let url: string  = 'galeria/' + id

    this.router.navigate([url]);
  }

  listarRopa(ngOptions: any) {
    if(ngOptions[1]){
      this.apiService.listarRopa().subscribe(
        respuesta => {

          let pSinValidar: any[] = [];

          for (let r of respuesta.posts) {

            // Posts no validadadas por el administrador
            if (r.aprobado) {
              pSinValidar.push(r);
            }

          }

          console.log(pSinValidar);
          this.posts = pSinValidar;

        },
        (error) => {
          console.error(error);
        }
      )
    }


  }

  ordenarNota() {
    this.apiService.getPostsMejoresByNota().subscribe(
      respuesta => {

        let pSinValidar: any[] = [];

        for (let r of respuesta.posts) {

          // Posts no validadadas por el administrador
          if (r.aprobado) {
            pSinValidar.push(r);
          }

        }

        console.log(pSinValidar);
        this.posts = pSinValidar;

      },
      (error) => {
        console.error(error);
      }
    )
  }




}
