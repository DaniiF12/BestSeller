import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { Post, Posts } from 'src/app/Modelo/Posts';
import Swal from 'sweetalert2';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Options } from '@angular-slider/ngx-slider';

@Component({
  selector: 'app-pantalones',
  templateUrl: './pantalones.component.html',
  styleUrls: ['./pantalones.component.css']
})
export class PantalonesComponent implements OnInit {

  value: number = 0;
  highValue: number = 10;
  options: Options = {
    floor: 0,
    ceil: 10,
  };
  value1=this.options.floor;
  value2=this.options.ceil;
  
  filterSearch = '';
  ngOptions = ['Todos los juegos','Nike','Adidas','Reebok', 'New Balance'];
  ngDropdown = this.ngOptions[1];

  posts:Posts[] | any;

  constructor(private apiService: ApiService,private router:Router) {}

  ngOnInit(): void {
    this.mostrarPostsPantalones();
  }

  listarJuegosform = new FormGroup({

    listarJuegos: new FormControl('', Validators.required)

  });

  mostrarPostsPantalones() {
    this.apiService.getPostsPantalones().subscribe(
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

  mostrarPostsNewBalancePantalones() {
    this.apiService.getPostsNewBalancePantalones().subscribe(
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

  mostrarPostsNikePantalones() {
    this.apiService.getPostsNikePantalones().subscribe(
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

  mostrarPostsAdidasPantalones() {
    this.apiService.getPostsAdidasPantalones().subscribe(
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

  mostrarPostsReebokPantalones() {
    this.apiService.getPostsReebokPantalones().subscribe(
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
    this.apiService.getPostsPantalonesByNota().subscribe(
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


  sliderNotaPantalones(value1: number, value2: number) {
    this.apiService.getPostsByNotaSlider(value1, value2).subscribe(
      (respuesta) => {
        console.log('Respuesta completa:', respuesta); // Verifica la estructura de la respuesta
  
        // Verifica si "data" es un arreglo
        if (respuesta && Array.isArray(respuesta.data)) {
          // Filtra los posts por 'aprobado' y por el rango de 'nota' que está entre 'value1' y 'value2'
          const pSinValidar = respuesta.data.filter((r: Post) => {
            return r.aprobado && r.nota >= value1 && r.nota <= value2 && r.tipo=='Pantalón';
          });
  
          console.log('Posts aprobados dentro del rango de nota:', pSinValidar);
          this.posts = pSinValidar;
        } else {
          console.warn('La respuesta no contiene un arreglo válido en "data".');
          this.posts = []; // Manejo de respuesta vacía o incorrecta
        }
      },
      (error) => {
        console.error('Error en la solicitud:', error);
        this.posts = []; // Manejo de error
      }
    );
  }

}
