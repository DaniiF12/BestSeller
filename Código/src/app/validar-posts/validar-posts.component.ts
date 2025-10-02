import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'validar-posts',
  templateUrl: './validar-posts.component.html',
  styleUrls: ['./validar-posts.component.css']
})
export class ValidarPostsComponent implements OnInit {

  posts: any;

  constructor(private apiService: ApiService, private Router: Router) { }

  ngOnInit(): void {
    this.mostrarPosts();
  }

  mostrarPosts() {
    this.apiService.getPosts().subscribe(
      respuesta => {

        let pSinValidar: any[] = [];

        for (let r of respuesta.posts) {

          // Posts no validadadas por el administrador
          if (!r.aprobado) {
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

  info(id: number) {
    let url: string  = 'post/' + id

    this.Router.navigate([url]);
  }

}
