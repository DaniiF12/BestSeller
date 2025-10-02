import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import {FormsModule,ReactiveFormsModule, Validators } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { ApiService } from './api.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { DropDownListAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { InicioComponent } from './inicio/inicio.component';
import { LoginComponent } from './login/login.component';
import { RegistroComponent } from './registro/registro.component';
import { PerfilComponent } from './perfil/perfil.component';
import { ContactoComponent } from './contacto/contacto.component';
import { QuizComponent } from './quiz/quiz.component';
import { QuizService } from './quiz.service';
import { CounterComponent } from './counter/counter.component';
import { CommonModule, PathLocationStrategy } from '@angular/common';
import { BackgroundDirective } from './background.directive';
import { BlogComponent } from './blog/blog.component';
import { ValidarEntradasComponent } from './validar-entradas/validar-entradas.component';
import { ListarComponent } from './listar/listar.component';
import { EditComponent } from './edit/edit.component';
import { AddComponent } from './add/add.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ValidarPostsComponent } from './validar-posts/validar-posts.component';
import { ShowPostComponent } from './show-post/show-post.component';
import { ShowEntradasComponent } from './show-entradas/show-entradas.component';
import { AddPostComponent } from './add-post/add-post.component';
import { GaleriaComponent } from './galeria/galeria.component';
import { PostFilterPipe } from './pipes/post-filter.pipe';
import { ComentariosComponent } from './comentarios/comentarios.component';
import { StarRatingComponent } from './star-rating/star-rating.component';
import { ShowComentariosComponent } from './show-comentarios/show-comentarios.component';
import { SudaderasComponent } from './sudaderas/sudaderas.component';
import { CamisetasComponent } from './camisetas/camisetas.component';
import { PantalonesComponent } from './pantalones/pantalones.component';
import { ZapatillasComponent } from './zapatillas/zapatillas.component';
import { ShowPreciosComponent } from './show-precios/show-precios.component';
import { DeseosComponent } from './deseos/deseos.component';
import { MejoresComponent } from './mejores/mejores.component';
import { PeoresComponent } from './peores/peores.component';
import { NikeComponent } from './nike/nike.component';
import { AdidasComponent } from './adidas/adidas.component';
import { ReebokComponent } from './reebok/reebok.component';
import { NewBalanceComponent } from './new-balance/new-balance.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ThemeSwitcherComponent } from './theme-switcher/theme-switcher.component';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { ModeradorComponent } from './moderador/moderador.component';
import { NgxSliderModule } from '@angular-slider/ngx-slider';
import { TestComponent } from './test/test.component';


@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    LoginComponent,
    RegistroComponent,
    PerfilComponent,
    ContactoComponent,
    QuizComponent,
    CounterComponent,
    BackgroundDirective,
    BlogComponent,
    ValidarEntradasComponent,
    ListarComponent,
    EditComponent,
    AddComponent,
    DashboardComponent,
    ValidarPostsComponent,
    ShowPostComponent,
    ShowEntradasComponent,
    AddPostComponent,
    GaleriaComponent,
    PostFilterPipe,
    ComentariosComponent,
    StarRatingComponent,
    ShowComentariosComponent,
    SudaderasComponent,
    CamisetasComponent,
    PantalonesComponent,
    ZapatillasComponent,
    ShowPreciosComponent,
    DeseosComponent,
    MejoresComponent,
    PeoresComponent,
    NikeComponent,
    AdidasComponent,
    ReebokComponent,
    NewBalanceComponent,
    ThemeSwitcherComponent,
    ModeradorComponent,
    TestComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    NgSelectModule,
    BrowserAnimationsModule,
    DropDownListModule,
    DropDownListAllModule,
    CommonModule,
    MatSlideToggleModule,
    NgxSliderModule

  ],
  providers: [ApiService, {provide: LocationStrategy, useClass: PathLocationStrategy}], //Posible solución a error de rutas en servidor: useClass: HashLocationStrategy
  bootstrap: [AppComponent]
})
export class AppModule { }
