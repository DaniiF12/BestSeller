import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-post',
  templateUrl: './show-post.component.html',
  styleUrls: ['./show-post.component.css']
})
export class ShowPostComponent implements OnInit {

  post: any;

  constructor(private apiService: ApiService, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    let id: any = this.route.snapshot.params['id'];
    this.mostrarPost(id);
  }

  mostrarPost(id: number) {

    this.apiService.getPosts().subscribe(
      respuesta => {

        for (let item of respuesta.posts) {
          if (item.id == id) {
            this.post = item;
          }
        }
        console.log(this.post);

      },
      (error) => {
        console.error(error);
      }
    )
  }

  aprobar() {

    this.apiService.updatePost(this.post).subscribe(
      respuesta => {

        console.log(respuesta);
        this.router.navigate(['dashboard']);

      },
      (error) => {
        console.error(error);
      }
    )
  }

  eliminar() {
    this.apiService.deletePost(this.post.id).subscribe(
      respuesta => {

        console.log(respuesta);
        this.router.navigate(['dashboard']);

      },
      (error) => {
        console.error(error);
      }
    )
  }


}

