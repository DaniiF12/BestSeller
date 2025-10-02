export class Blog {
  public id: number;
  public titulo: string;
  public texto:string;


  constructor(id:number,titulo: string,texto:string) {
  this.id = id;
  this.titulo = titulo;
  this.texto = texto;
  }
}
