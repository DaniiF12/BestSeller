import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddPostComponent } from './add-post/add-post.component';
import { AddComponent } from './add/add.component';
import { AdidasComponent } from './adidas/adidas.component';
import { BlogComponent } from './blog/blog.component';
import { CamisetasComponent } from './camisetas/camisetas.component';
import { ComentariosComponent } from './comentarios/comentarios.component';
import { ContactoComponent } from './contacto/contacto.component';
import { CounterComponent } from './counter/counter.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DeseosComponent } from './deseos/deseos.component';
import { GaleriaComponent } from './galeria/galeria.component';
import { InicioComponent } from './inicio/inicio.component';
import { ListarComponent } from './listar/listar.component';
import { LoginComponent } from './login/login.component';
import { MejoresComponent } from './mejores/mejores.component';
import { NewBalanceComponent } from './new-balance/new-balance.component';
import { NikeComponent } from './nike/nike.component';
import { PantalonesComponent } from './pantalones/pantalones.component';
import { PeoresComponent } from './peores/peores.component';
import { PerfilComponent } from './perfil/perfil.component';
import { QuizComponent } from './quiz/quiz.component';
import { ReebokComponent } from './reebok/reebok.component';
import { RegistroComponent } from './registro/registro.component';
import { ShowEntradasComponent } from './show-entradas/show-entradas.component';
import { ShowPostComponent } from './show-post/show-post.component';
import { SudaderasComponent } from './sudaderas/sudaderas.component';
import { ZapatillasComponent } from './zapatillas/zapatillas.component';
import { ModeradorComponent } from './moderador/moderador.component';
import { TestComponent } from './test/test.component';

const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'inicio', component: InicioComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'perfil', component: PerfilComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'listar', component: ListarComponent },
  { path: 'add', component: AddComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'post/:id', component: ShowPostComponent },
  { path: 'entrada/:id', component: ShowEntradasComponent },
  { path: 'addPost', component: AddPostComponent },
  { path: 'galeria', component: GaleriaComponent },
  { path: 'galeria/:id', component: ComentariosComponent  },
  { path: 'quiz', component: CounterComponent },
  { path: 'start', component: QuizComponent },
  { path: 'sudaderas', component: SudaderasComponent },
  { path: 'camisetas', component: CamisetasComponent },
  { path: 'pantalones', component: PantalonesComponent },
  { path: 'zapatillas', component: ZapatillasComponent },
  { path: 'deseos', component: DeseosComponent },
  { path: 'mejores', component: MejoresComponent },
  { path: 'peores', component: PeoresComponent },
  { path: 'nike', component: NikeComponent },
  { path: 'adidas', component: AdidasComponent },
  { path: 'reebok', component: ReebokComponent },
  { path: 'newbalance', component: NewBalanceComponent },
  { path: 'moderador', component: ModeradorComponent },
  { path: 'test', component: TestComponent },


];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
