import { Component, OnInit, EventEmitter } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { first } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ApiService } from 'src/app/api.service';
import { Blog } from 'src/app/Modelo/Blog';

@Component({
selector: 'app-blog',
templateUrl: './blog.component.html',
styleUrls: ['./blog.component.css']
})

export class BlogComponent implements OnInit {


  angForm: FormGroup;

  Error: boolean = false;

  entradas:Blog[] | any;
  iControl: any;
  loginbtn:boolean;
  logoutbtn:boolean;

  constructor(private fb: FormBuilder,private dataService: ApiService,private router:Router, private route: ActivatedRoute) {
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

    this.angForm = this.fb.group({
      titulo: ['', [Validators.required]],
      texto: ['', Validators.required]
    });

}


ngOnInit(): void {
  this.mostrarEntradas();
}

private changeName(name: boolean): void {

  this.logoutbtn = name;
  this.loginbtn = !name;

}

postdata(angForm1:any)
{

  if (angForm1.value.titulo == '' || angForm1.value.texto == '') {
    this.Error = true;
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Titulo, or texto is incorrect!',
      footer: '<a href="blog">See all threads</a>'
    })
  }
  else {
  this.dataService.submitblog(angForm1.value.titulo,angForm1.value.texto)
    .pipe(first())
    .subscribe(
      data => {
        Swal.fire(
          'Good job!',
          'You have added a thread!',
          'success'
        )
        window.location.href = window.location.href;
      });
  }

}


mostrarEntradas() {
  this.dataService.getEntradas().subscribe(
    respuesta => {

      let pSinValidar: any[] = [];

      for (let r of respuesta.entradas) {

        // Entradas no validadadas por el administrador
        if (r.aprobado) {
          pSinValidar.push(r);
        }

      }

      console.log(pSinValidar);
      this.entradas = pSinValidar;

    },
    (error) => {
      console.error(error);
    }
  )
}

deleteEntrada(id:any, iControl:any) {
  if(window.confirm("Desea eliminar la entrada?")){
    this.dataService.deleteEntrada(id).subscribe( res => {
      console.log(res);
      this.entradas.splice(iControl,1);
      Swal.fire(
        'Good job!',
        'You have deleted a entrada!',
        'success'
      )
    });
    window.location.href = window.location.href;

  }
}

isAutenticado(): boolean {

  return this.dataService.isLoggedIn();

}

isAdmin() {
  return this.dataService.isAdmin();
 }

 isModerador() {
  return this.dataService.isModerador();
 }



get titulo() {
  return this.angForm.get('titulo');
}

get texto() {
  return this.angForm.get('texto');
}

}


