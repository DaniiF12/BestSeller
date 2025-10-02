import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { Posts } from 'src/app/Modelo/Posts';
import Swal from 'sweetalert2';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-nike',
  templateUrl: './nike.component.html',
  styleUrls: ['./nike.component.css']
})
export class NikeComponent implements OnInit {


  filterSearch = '';
  ngOptions = ['Todas las prendas','Nike','Adidas','Reebok', 'New Balance'];
  ngDropdown = this.ngOptions[1];

  posts:Posts[] | any;

  constructor(private apiService: ApiService,private router:Router) {}

  ngOnInit(): void {
    this.mostrarPosts();
  }

  listarJuegosform = new FormGroup({

    listarJuegos: new FormControl('', Validators.required)

  });

  mostrarPosts() {
    this.apiService.getPosts().subscribe(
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

  mostrarPostsNike() {
    this.apiService.getPostsNike().subscribe(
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

  mostrarPostsAdidas() {
    this.apiService.getPostsAdidas().subscribe(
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

  mostrarPostsReebok() {
    this.apiService.getPostsReebok().subscribe(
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

  mostrarPostsNewBalance() {
    this.apiService.getPostsNewBalance().subscribe(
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
    this.apiService.getPostsByNota().subscribe(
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
