import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import Swal from 'sweetalert2';
import { first } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';
import { Deseos } from 'src/app/Modelo/Deseos';
import { Users } from 'src/app/Modelo/Users';

@Component({
  selector: 'app-comentarios',
  templateUrl: './comentarios.component.html',
  styleUrls: ['./comentarios.component.css']
})
export class ComentariosComponent implements OnInit {

  angForm: FormGroup;
  priceForm: FormGroup;
  Error: boolean = false;
  url = '';
  getid = '';
  precios: any;
  @Input() post: any;

  name: any;
  email: any;
  user: any;
  id: any;
  deseos:Deseos[] | any;


  loginbtn:boolean;
  logoutbtn:boolean;


  constructor(private fb: FormBuilder,private route: ActivatedRoute, private dataService: ApiService,private router:Router) {
    this.angForm = this.fb.group({
      comentario: ['', Validators.required],
      nota: ['', Validators.required]
    });;

    this.priceForm = this.fb.group({
      tienda: ['', Validators.required],
      precio: ['', Validators.required],
      enlace: ['', Validators.required]
    });;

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

    this.dataService.getUsers().subscribe( respuesta => {

      for (let user of respuesta.users) {
        if ( user.email == localStorage.getItem('token') ) {
          this.user = user;
        }
      }
      console.log(respuesta);
      console.log(this.user);
    });

    let id: any = this.route.snapshot.params['id'];
    this.getid = id;
    this.mostrarPost(id);
  }


  private changeName(name: boolean): void {

    this.logoutbtn = name;
    this.loginbtn = !name;

  }

  isAdmin(): boolean {
    return this.dataService.isAdmin();
  }

  changeRating(rating: number) {
    this.post.rating = rating;
    }

  desear(name: any, marca:any, tipo:any, nota:any, photo:any, user_id: any) {
        this.dataService.desear(name, marca, tipo, nota, photo, this.user.id).subscribe( res => {
          console.log(res);
        });
    }

  deletePost(id: any) {
      if(window.confirm("Desea eliminar el post?")){
        this.dataService.deletePost(id).subscribe( res => {
          console.log(res);
          Swal.fire(
            'Good job!',
            'You have deleted a post!',
            'success'
          )
          this.router.navigate(['/galeria']);
        });
      }
    }

  mostrarPost(id: number) {

    this.dataService.getPosts().subscribe(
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


      goBack() {
        this.router.navigate(['/galeria']);
        }

  postcomentario(angForm1:any){
    if (angForm1.value.comentario == '') {
      this.Error = true;
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Completa el comentario!'
      })
    }
    else if(angForm1.value.nota == '') {
      this.Error = true;
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Pon una nota!'
      })
    }
    else if(localStorage.getItem("autenticado") == '0'){
      this.Error = true;
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Tienes que iniciar sesión!'
      })
    }else {
      console.log(this.getid + " comentarios.component.ts OK");
      this.dataService.comentarioregistration(angForm1.value.comentario, angForm1.value.nota, this.getid).subscribe();
        Swal.fire(
          'Good job!',
          'Comentario enviado!',
          'success'
        )
        window.location.href = window.location.href;
    }
  }

  postprice(priceForm1:any){
    if (priceForm1.value.tienda == '') {
      this.Error = true;
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Completa el nombre de la tienda!'
      })
    }
    else if(priceForm1.value.precio == '') {
      this.Error = true;
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Pon un precio!'
      })
    }
    else if(priceForm1.value.enlace == '') {
      this.Error = true;
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Pon un enlace!'
      })
    }
    else if(localStorage.getItem("autenticado") == '0'){
      this.Error = true;
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Tienes que iniciar sesión!'
      })
    }else {
      console.log(this.getid + " comentarios.component.ts OK");
      this.dataService.priceregistration(priceForm1.value.tienda, priceForm1.value.precio,priceForm1.value.enlace, this.getid).subscribe();
        Swal.fire(
          'Good job!',
          'Precio Registrado!',
          'success'
        )
        window.location.href = window.location.href;
    }
  }


   isShowDiv = true;

  toggleDisplayDiv() {
    this.isShowDiv = !this.isShowDiv;
  }

}
