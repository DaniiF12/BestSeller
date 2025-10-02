import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Users } from 'src/app/Modelo/Users';
import { Posts } from 'src/app/Modelo/Posts';
import { ApiService } from 'src/app/api.service';
import { Observable } from 'rxjs';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';

@Component({
  selector: 'app-listar',
  templateUrl: './listar.component.html',
  styleUrls: ['./listar.component.css']
})


export class ListarComponent implements OnInit {

  userForm = new FormGroup({
    id: new FormControl(''),
    name: new FormControl(''),
    email: new FormControl(''),
    status: new FormControl('')
  });

  postForm = new FormGroup({
    title: new FormControl(''),
  });

  users:Users[] | any;
  posts:Posts[] | any;
  id: any;
  user: any;

  name: any;
  email: any;
  status: any;
  angForm: FormGroup;



  constructor(public apiService:ApiService, private router:Router, private fb: FormBuilder) {

    this.angForm = this.fb.group({
      titulo: ['', [Validators.required]]
    });

   }

  ngOnInit(): void {
    this.getUsers();
    this.getPosts();
  }

  get titulo() {
    return this.angForm.get('titulo');
  }

  getUsers(){
    this.apiService.getUsers().subscribe(response => {
      const { users } = response
      this.users = users;
    });
  }

  getPosts(){
    this.apiService.getPosts().subscribe(response => {
      const { posts } = response
      this.posts = posts;
    });
  }

  getUser(id:any) {
      this.apiService.getUser(id).subscribe( res => {
        const { id, name, email, status } = res.data;
        this.id = id;
        console.log(res.data);
        this.userForm.setValue({id, name, email, status})
      }, (error) => {
        console.error(error);
      })
  }

  getPost(id:any) {
    this.apiService.getPost(id).subscribe( res => {
      const { id, title } = res.data;
      this.id = id;
      console.log(res.data);
      this.postForm.setValue({title})
    }, (error) => {
      console.error(error);
    })
}



  deleteUser(id:any, iControl:any) {
    if(window.confirm("Desea eliminar el usuario?")){
      this.apiService.deleteUser(id).subscribe( res => {
        console.log(res);
        this.users.splice(iControl,1);
        Swal.fire(
          'Good job!',
          'You have deleted an account!',
          'success'
        )
        this.getUsers();
      });
    }
  }

  deletePost(id:any, iControl:any) {
    if(window.confirm("Desea eliminar el post?")){
      this.apiService.deletePost(id).subscribe( res => {
        console.log(res);
        this.users.splice(iControl,1);
        Swal.fire(
          'Good job!',
          'You have deleted a post!',
          'success'
        )
        this.getPosts();
      });
    }
  }

  updateUser() {
    this.apiService.updateUser(this.id, this.userForm.value).subscribe(
      respuesta => {
        Swal.fire(
          'Good job!',
          'User Edited!',
          'success'
        )
        console.log(respuesta);
        window.location.href = window.location.href;
      },(error) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'You need to select one user!'
        })
         console.error(error);
      }
    )
  }


  isShowDiv = true;

  toggleDisplayDiv() {
    this.isShowDiv = !this.isShowDiv;
  }

  isAdmin() {
    return this.apiService.isAdmin();
   }


}
