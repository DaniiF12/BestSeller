export class Comentarios {
  public Id: number;
  public comentarios: string;
  public posts_id:number;


  constructor(Id:number,comentarios: string,posts_id:number) {
  this.Id = Id;
  this.comentarios = comentarios;
  this.posts_id = posts_id;
  }
}
