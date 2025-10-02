export class Posts {
  public id: number;
  public title: string;
  public photo:string;
  public marca:string;
  public tipo:string;
  public nota:number;
  public aprobado: boolean;



  constructor(id:number,title: string,photo:string,marca:string,tipo:string,nota:number,aprobado:boolean) {
  this.id = id;
  this.title = title;
  this.photo = photo;
  this.marca = marca;
  this.tipo = tipo;
  this.nota = nota;
  this.aprobado = aprobado;

  }
}
export interface Post {
  aprobado: unknown;
  id: number;
  title: string;
  photo: string;
  marca: string;
  tipo: string;
  nota: number;
}
