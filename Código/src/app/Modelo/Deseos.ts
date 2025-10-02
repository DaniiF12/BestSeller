export class Deseos {
  public id: number;
  public name: string;
  public photo:string;
  public marca:string;
  public tipo:string;
  public nota:number;
  public user_id:number;


  constructor(id:number,name: string, marca: string, tipo: string, photo: string, nota: number, user_id:number) {
  this.id = id;
  this.name = name;
  this.marca = marca;
  this.tipo = tipo;
  this.photo = photo;
  this.nota = nota;
  this.user_id = user_id;
  }
}
