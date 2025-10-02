export class Contacto {
  public id: number;
  public name: string;
  public email:string;
  public message:string;

  constructor(id:number,name: string,email:string,message:string) {
  this.id = id;
  this.name = name;
  this.email = email;
  this.message = message;
  }
}
