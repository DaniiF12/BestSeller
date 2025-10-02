import { Injectable, Output, EventEmitter } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Users } from './Modelo/Users';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  redirectUrl: any;

  //Para local
  baseUrl:string = "http://localhost/bestseller/php/";

  //Para servidor   
  // baseUrl:string = "http://www.bestseller.daw/php/";
  // baseUrl:string = "api/";

  @Output() getLoggedInName: EventEmitter<any> = new EventEmitter();

  constructor(private httpClient : HttpClient) { }

  public userregistration(name: any,email: any,photo: any,pwd: any) {

    return this.httpClient.post<any>(this.baseUrl + 'register.php', { name,email,photo,pwd })
    .pipe(map(Users => {
    return Users;

    }));

}

public userlogin(username: any, password: any) {

  return this.httpClient.post<any>(this.baseUrl + 'login.php', { username, password })
  .pipe(map(Users => {
    this.setToken(Users[0].email);
    this.getLoggedInName.emit(true);

    //alert(Users[0].status);
    let status = Users[0].status + '';

    localStorage.setItem('status', status);
    return Users;

  }));

}

public submitticket(name: any,email: any,message: any) {

  return this.httpClient.post<any>(this.baseUrl + 'submit.php', { name,email,message })
  .pipe(map(Tickets => {
    return Tickets;

    }));

}

public submitblog(titulo: any,texto: any) {

  return this.httpClient.post<any>(this.baseUrl + 'entradas_blog.php', { titulo,texto })
  .pipe(map(Blogs => {
    return Blogs;

    }));

}

public postregistration(title: any,photo: any,marca: any,tipo: any,nota:any) {
  return this.httpClient.post<any>(this.baseUrl + 'posts.php', { title,photo,marca,tipo,nota })
  .pipe(map(Posts => {
    return Posts;

    }));

}

public priceregistration(tienda: any, precio: any, enlace:any, posts_id: any) {
  return this.httpClient.post<any>(this.baseUrl + 'enviar_precio_post.php', { tienda,precio,enlace,posts_id })
  .pipe(map(Precios => {
    return Precios;

    }));

}

public comentarioregistration(comentario: any, nota:any, posts_id: any) {
  console.log({comentario, nota, posts_id}+ comentario + nota + posts_id + " api.service");
  return this.httpClient.post<any>(this.baseUrl + 'enviar_comentario_post.php', { comentario, nota, posts_id })
  .pipe(map(Comentarios => {
    console.log(Comentarios);
    return Comentarios;

    }));
}

getEntradas(){
  return this.httpClient.get<any>(this.baseUrl+'entradas_blog.php');
}

updateEntrada(obj: any) {
  return this.httpClient.put<any>(this.baseUrl+'entradas_blog.php', obj);
}

deleteEntrada(id:any):Observable<any>{
  return this.httpClient.delete<any>(this.baseUrl+'entradas_blog.php'+`?id=${id}`);
}

getUsers(){
  return this.httpClient.get<any>(this.baseUrl);
}

getPosts(){
  return this.httpClient.get<any>(this.baseUrl+'posts.php');
}

getPostsNike(){
  return this.httpClient.get<any>(this.baseUrl+'postsNike.php');
}

getPostsAdidas(){
  return this.httpClient.get<any>(this.baseUrl+'postsAdidas.php');
}

getPostsReebok(){
  return this.httpClient.get<any>(this.baseUrl+'postsReebok.php');
}

getPostsNewBalance(){
  return this.httpClient.get<any>(this.baseUrl+'postsNewBalance.php');
}

getPostsSudaderas(){
  return this.httpClient.get<any>(this.baseUrl+'postsSudaderas.php');
}

getPostsCamisetas(){
  return this.httpClient.get<any>(this.baseUrl+'postsCamisetas.php');
}

getPostsPantalones(){
  return this.httpClient.get<any>(this.baseUrl+'postsPantalones.php');
}

getPostsZapatillas(){
  return this.httpClient.get<any>(this.baseUrl+'postsZapatillas.php');
}

getPostsMejores(){
  return this.httpClient.get<any>(this.baseUrl+'postsMejores.php');
}

getPostsPeores(){
  return this.httpClient.get<any>(this.baseUrl+'postsPeores.php');
}

getPostsByNota(){
  return this.httpClient.get<any>(this.baseUrl+'posts_order_by_nota.php');
}

getPostsByNotaSlider(value1: number, value2: number): Observable<any> {
  const url = `${this.baseUrl}/posts_order_by_nota.php?value1=${encodeURIComponent(
    value1
  )}&value2=${encodeURIComponent(value2)}`;
  console.log('URL generada:', url);
  return this.httpClient.get<any>(url);
}

getPostsCamisetasByNota(){
  return this.httpClient.get<any>(this.baseUrl+'postsCamisetas_order_by_nota.php');
}

getPostsSudaderasByNota(){
  return this.httpClient.get<any>(this.baseUrl+'postsSudaderas_order_by_nota.php');
}

getPostsPantalonesByNota(){
  return this.httpClient.get<any>(this.baseUrl+'postsPantalones_order_by_nota.php');
}

getPostsZapatillasByNota(){
  return this.httpClient.get<any>(this.baseUrl+'postsZapatillas_order_by_nota.php');
}

getPostsMejoresByNota(){
  return this.httpClient.get<any>(this.baseUrl+'postsMejores_order_by_nota.php');
}

getPostsPeoresByNota(){
  return this.httpClient.get<any>(this.baseUrl+'postsPeores_order_by_nota.php');
}

getPostsNikePantalones(){
  return this.httpClient.get<any>(this.baseUrl+'postsNikePantalones.php');
}

getPostsAdidasPantalones(){
  return this.httpClient.get<any>(this.baseUrl+'postsAdidasPantalones.php');
}

getPostsReebokPantalones(){
  return this.httpClient.get<any>(this.baseUrl+'postsReebokPantalones.php');
}

getPostsNewBalancePantalones(){
  return this.httpClient.get<any>(this.baseUrl+'postsNewBalancePantalones.php');
}

getPostsNikeSudaderas(){
  return this.httpClient.get<any>(this.baseUrl+'postsNikeSudaderas.php');
}

getPostsAdidasSudaderas(){
  return this.httpClient.get<any>(this.baseUrl+'postsAdidasSudaderas.php');
}

getPostsReebokSudaderas(){
  return this.httpClient.get<any>(this.baseUrl+'postsReebokSudaderas.php');
}

getPostsNewBalanceSudaderas(){
  return this.httpClient.get<any>(this.baseUrl+'postsNewBalanceSudaderas.php');
}

getPostsNikeCamisetas(){
  return this.httpClient.get<any>(this.baseUrl+'postsNikeCamisetas.php');
}

getPostsAdidasCamisetas(){
  return this.httpClient.get<any>(this.baseUrl+'postsAdidasCamisetas.php');
}

getPostsReebokCamisetas(){
  return this.httpClient.get<any>(this.baseUrl+'postsReebokCamisetas.php');
}

getPostsNewBalanceCamisetas(){
  return this.httpClient.get<any>(this.baseUrl+'postsNewBalanceCamisetas.php');
}

getPostsNikeZapatillas(){
  return this.httpClient.get<any>(this.baseUrl+'postsNikeZapatillas.php');
}

getPostsAdidasZapatillas(){
  return this.httpClient.get<any>(this.baseUrl+'postsAdidasZapatillas.php');
}

getPostsReebokZapatillas(){
  return this.httpClient.get<any>(this.baseUrl+'postsReebokZapatillas.php');
}

getPostsNewBalanceZapatillas(){
  return this.httpClient.get<any>(this.baseUrl+'postsNewBalanceZapatillas.php');
}

listarRopa(){
  return this.httpClient.get<any>(this.baseUrl+'listarRopa.php');
}

deleteUser(id:any):Observable<any>{
  return this.httpClient.delete<any>(this.baseUrl+`?id=${id}`);
}

getUser(id:any):Observable<any>{
return this.httpClient.get<any>(this.baseUrl+`?id=${id}`);
}

getPrecio(id:any):Observable<any>{
  return this.httpClient.get<any>(this.baseUrl+'precios_posts.php'+`?id=${id}`);
  }

getPost(id:any):Observable<any>{
return this.httpClient.get<any>(this.baseUrl+'posts.php'+`?id=${id}`);
}

updateUser(id:any, obj?:any):Observable<any>{
  return this.httpClient.put<any>(this.baseUrl+'updateUser.php'+`?id=${id}`, obj);
}

updatePrecio(id:any, obj?:any):Observable<any>{
  return this.httpClient.put<any>(this.baseUrl+'precios_posts.php'+`?id=${id}`, obj);
}

updatePost(obj: any) {
  return this.httpClient.put<any>(this.baseUrl+'posts.php', obj);
}

deletePost(id:any):Observable<any>{
  return this.httpClient.delete<any>(this.baseUrl+'posts.php'+`?id=${id}`);
}

desear(name: any, marca:any, tipo:any, nota:any, photo:any, user_id:any):Observable<any>{
  return this.httpClient.post<any>(this.baseUrl+'deseos.php', { name, marca, tipo, nota, photo, user_id });
}

getDeseos(){
  return this.httpClient.get<any>(this.baseUrl+'deseos.php');
}

getDeseo(id:number):Observable<any>{
  return this.httpClient.get<any>(this.baseUrl+'deseos.php'+`?id=${id}`);
  }

deleteDeseo(id:any):Observable<any>{
  return this.httpClient.delete<any>(this.baseUrl+'deseos.php'+`?id=${id}`);
}

deleteComentario(id:any):Observable<any>{
  return this.httpClient.delete<any>(this.baseUrl+'comentarios_posts.php'+`?id=${id}`);
}

editar(obj:any) {
  return this.httpClient.put<any>(this.baseUrl+'editar.php', obj);
}

getComentarios(){
  return this.httpClient.get<any>(this.baseUrl+'comentarios_posts.php');
}

getPrecios(){
  return this.httpClient.get<any>(this.baseUrl+'precios_posts.php');
}

deletePrecio(id:any):Observable<any>{
  return this.httpClient.delete<any>(this.baseUrl+'precios_posts.php'+`?id=${id}`);
}

//token
setToken(token: string) {
  localStorage.setItem('token', token);
  localStorage.setItem('autenticado', '1');
}

getToken() {
  return localStorage.getItem('token');
}

deleteToken() {
  localStorage.removeItem('token');
  this.getLoggedInName.emit(false);
  localStorage.setItem('status', '0');
  localStorage.setItem('autenticado', '0');
}

isLoggedIn() {
  const usertoken = this.getToken();

  if (usertoken != null) {
    return true
  }

  return false;

}

isAdmin(): boolean {
  if ( localStorage.getItem('status') == '1' ) {
    return true;
  }
  else {
    return false;
  }
}

isModerador(): boolean {
  if ( localStorage.getItem('status') == '2' ) {
    return true;
  }
  else {
    return false;
  }
}



}
