import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/api.service';
import { ActivatedRoute } from '@angular/router';
import { first } from 'rxjs/operators';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Comentarios } from 'src/app/Modelo/Comentarios';
import { Posts } from '../Modelo/Posts';
import { Users } from '../Modelo/Users';
import { Precios } from '../Modelo/Precios';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-show-precios',
  templateUrl: './show-precios.component.html',
  styleUrls: ['./show-precios.component.css']
})
export class ShowPreciosComponent implements OnInit {
  //getid = '';
  users:Users[] | any;
  precios:Precios[] | any;
  posts:Posts[] | any;
  id: any;
  iControl: any;
  loginbtn:boolean;
  logoutbtn:boolean;
  Error: boolean = false;

  priceForm = new FormGroup({
    id: new FormControl(''),
    tienda: new FormControl(''),
    precio: new FormControl('')
  });


  tienda: any;
  precio: any;
  enlace: any;
  posts_id: any;


  constructor(private apiService: ApiService, private route: ActivatedRoute, private router: Router, private fb: FormBuilder) {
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
    this.mostrarPrecios(id);
  }

  private changeName(name: boolean): void {

    this.logoutbtn = name;
    this.loginbtn = !name;

  }

  getPrecio(id:any) {
    this.apiService.getPrecio(id).subscribe( res => {
      const { id, tienda, precio } = res.data;
      this.id = id;
      console.log(res.data);
      this.priceForm.setValue({id, tienda, precio})
    }, (error) => {
      console.error(error);
    })
}


  mostrarPrecios(id: number){
    this.apiService.getPrecios().subscribe(

      response => {
        let preciosbuenos: any[] = [];

        const { precios } = response;

        this.precios = precios;
        for (let r of response.precios) {
          if(r.posts_id == id){
            preciosbuenos.push(r);
          }

        }
        console.log(preciosbuenos);
        this.precios = preciosbuenos;
      }
    );

  }

  deletePrecio(id:any, iControl:any) {
    if(window.confirm("Desea eliminar el precio?")){
      this.apiService.deletePrecio(id).subscribe( res => {
        console.log(res);
        this.users.splice(iControl,1);
        Swal.fire(
          'Good job!',
          'You have deleted a price!',
          'success'
        )
      });
      window.location.href = window.location.href;

    }
  }

  updatePrecio() {
    this.apiService.updatePrecio(this.id, this.priceForm.value).subscribe(
      respuesta => {
        Swal.fire(
          'Good job!',
          'Price Edited!',
          'success'
        )
        console.log(respuesta);
        window.location.href = window.location.href;
      },(error) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'You need to select one price!'
        })
         console.error(error);

      }
    )
  }

  

  isShowDiv = true;

  toggleDisplayDiv() {
    this.isShowDiv = !this.isShowDiv;
  }


  isAdmin() {
    return this.apiService.isAdmin();
   }

}
