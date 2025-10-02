import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, OnInit } from '@angular/core';
import { QuizService } from '../quiz.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
  animations:[
    trigger('answer', [
      transition('void => *', [style({ opacity: 0, transform: 'translateY(-3rem)'}), animate(300)])
    ])
  ]
})
export class QuizComponent implements OnInit {
  quizzes : any[] = [];

  currentQuiz: any;
  answerSelected = false;
  correctAnswers = 0;
  incorrectAnswers = 0;
  prevAnswered: any[] = [];

  result = false;
  resultStatus = 'Show Result';
  skill = '';
  url: any;
  imageUrl: any;

    constructor(private quizService: QuizService) { }

    ngOnInit(): void {
      this.quizzes = this.quizService.getQuizzes();
      this.currentQuiz = this.getRandom();

      this.prevAnswered.push(this.currentQuiz);
    }

    onAnswer(option: boolean){
      this.answerSelected = true;
      setTimeout(() => {
        let newQuiz = this.getRandom();
         while(this.prevAnswered.includes(newQuiz) && this.prevAnswered.length < 10){
          newQuiz = this.getRandom();
         }
         this.currentQuiz = newQuiz;
          this.prevAnswered.push(this.currentQuiz);

          this.answerSelected = false;
      }, 300);

      if(option){
        this.correctAnswers++;
      }else{
        this.incorrectAnswers++;
      }

    }

    getRandom(){
      return Math.floor(Math.random() * this.quizzes.length);
    }

    showResult(){
      this.result = true;
      this.resultStatus = 'Play Again!';
      if(this.correctAnswers<5){
        this.skill = 'Desinteresado de la moda';
        this.imageUrl = '/assets/logo.png'
      }
      else if(this.correctAnswers>=5 && this.correctAnswers<=7){
        this.skill = 'Interesado en la moda';
        this.imageUrl = '/assets/logo.png'
      }
      else if(this.correctAnswers>=8 && this.correctAnswers<=9){
        this.skill = 'Experto en la moda';
        this.imageUrl = '/assets/logo.png'
      }
      else if(this.correctAnswers==10){
        this.skill = 'Dios de la moda';
        this.imageUrl = '/assets/logo.png'
      }
    }
    playAgain(){
      this.prevAnswered = [];
      this.prevAnswered.push(this.getRandom());
      this.correctAnswers = 0;
      this.incorrectAnswers = 0;
    }


}
