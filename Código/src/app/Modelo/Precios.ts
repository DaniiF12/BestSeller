export class Precios {
  public Id: number;
  public tienda: string;
  public enlace: string;
  public precio:number;
  public posts_id:number;


  constructor(Id:number,tienda: string,enlace: string,precio:number,posts_id:number) {
  this.Id = Id;
  this.tienda = tienda;
  this.enlace = enlace;
  this.precio = precio;
  this.posts_id = posts_id;
  }
}
