import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.css']
})
export class StarRatingComponent implements OnInit {

  auxRating: any;
  @Input() rating: any;
  @Output() ratingChanged = new EventEmitter<any>();


  constructor() { }

  restoreRating() {
    this.auxRating = this.rating;
    }

  ngOnInit() {
    this.restoreRating();
    }

    setRating() {
      this.ratingChanged.emit(this.auxRating);
      }


}
