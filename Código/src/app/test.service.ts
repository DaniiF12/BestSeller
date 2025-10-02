import { Injectable } from '@angular/core';

interface Test{
    question: string;
    answer: { option: string, correct: boolean } [];
}

@Injectable({
  providedIn: 'root'
})
export class TestService {
  quizzes: Test[] = [
    {
      question: '¿De que país proviene H&M?',
      answer: [
        { option: 'Suiza', correct: false },
        { option: 'Suecia', correct: true },
        { option: 'Estados Unidos', correct: false },
        { option: 'Alemania', correct: false },
      ]
    },
    {
      question: '¿De que país proviene Manolo Blahnik?',
      answer: [
        { option: 'Alemania', correct: false },
        { option: 'Italia', correct: false },
        { option: 'España', correct: true },
        { option: 'Londres', correct: false },
      ]
    },
    {
      question: '¿De que país proviene Dior?',
      answer: [
        { option: 'Alemania', correct: false },
        { option: 'Suecia', correct: false },
        { option: 'Francia', correct: true },
        { option: 'Italia', correct: false },
      ]
    },
    {
      question: '¿De que país proviene Pull & Bear?',
      answer: [
        { option: 'España', correct: true },
        { option: 'Suecia', correct: false },
        { option: 'Francia', correct: false },
        { option: 'Italia', correct: false },
      ]
    },
    {
      question: '¿De que país proviene Prada?',
      answer: [
        { option: 'Alemania', correct: false },
        { option: 'Suecia', correct: false },
        { option: 'Francia', correct: false },
        { option: 'Italia', correct: true },
      ]
    },
    {
      question: '¿De que país proviene Jimmy Choo?',
      answer: [
        { option: 'Alemania', correct: false },
        { option: 'Inglaterra', correct: true },
        { option: 'Francia', correct: false },
        { option: 'Estados Unidos', correct: false },
      ]
    },
    {
      question: '¿De que país proviene Calvin Klein?',
      answer: [
        { option: 'Alemania', correct: false },
        { option: 'Inglaterra', correct: false },
        { option: 'EStados Unidos', correct: true },
        { option: 'Italia', correct: false },
      ]
    },
    {
      question: '¿De que país proviene Fendi?',
      answer: [
        { option: 'Italia', correct: true },
        { option: 'Suecia', correct: false },
        { option: 'Francia', correct: false },
        { option: 'Alemania', correct: false },
      ]
    },
    {
      question: '¿De que país proviene Bershka?',
      answer: [
        { option: 'Alemania', correct: false },
        { option: 'España', correct: true },
        { option: 'Francia', correct: false },
        { option: 'Italia', correct: false },
      ]
    },
    {
      question: '¿De que país proviene Moschino?',
      answer: [
        { option: 'Alemania', correct: false },
        { option: 'España', correct: false },
        { option: 'Francia', correct: false },
        { option: 'Italia', correct: true },
      ]
    }
  ]



  getQuizzes(){
    return this.quizzes;
  }
}
