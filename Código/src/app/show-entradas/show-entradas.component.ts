import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-entradas',
  templateUrl: './show-entradas.component.html',
  styleUrls: ['./show-entradas.component.css']
})
export class ShowEntradasComponent implements OnInit {

  entrada: any;

  constructor(private apiService: ApiService, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    let id: any = this.route.snapshot.params['id'];
    this.mostrarEntrada(id);
  }

  mostrarEntrada(id: number) {

    this.apiService.getEntradas().subscribe(
      respuesta => {

        for (let item of respuesta.entradas) {
          if (item.id == id) {
            this.entrada = item;
          }
        }
        console.log(this.entrada);

      },
      (error) => {
        console.error(error);
      }
    )
  }

  aprobar() {

    this.apiService.updateEntrada(this.entrada).subscribe(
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
    this.apiService.deleteEntrada(this.entrada.id).subscribe(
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

