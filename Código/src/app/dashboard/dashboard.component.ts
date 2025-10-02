import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  constructor(public apiservice: ApiService) { }

  ngOnInit(): void {

  }

  isAdmin() {
   return this.apiservice.isAdmin();
  }



}
