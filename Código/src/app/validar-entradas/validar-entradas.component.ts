import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'validar-entradas',
  templateUrl: './validar-entradas.component.html',
  styleUrls: ['./validar-entradas.component.css']
})
export class ValidarEntradasComponent implements OnInit {

  entradas: any;

  constructor(private apiService: ApiService, private Router: Router) { }

  ngOnInit(): void {
    this.mostrarEntradas();
  }

  mostrarEntradas() {
    this.apiService.getEntradas().subscribe(
      respuesta => {

        let pSinValidar: any[] = [];

        for (let r of respuesta.entradas) {

          // Entradas no validadadas por el administrador
          if (!r.aprobado) {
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

  info(id: number) {
    let url: string  = 'entrada/' + id

    this.Router.navigate([url]);
  }

}
