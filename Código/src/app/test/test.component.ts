import { Component } from '@angular/core';

@Component({
  selector: 'app-test',
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.css']
})
export class TestComponent {
  // Definir las preguntas y las respuestas
  questions = [
    {
      question: '¿Qué tipo de prenda prefieres?',
      options: ['Casual', 'Deportiva', 'Elegante']
    },
    {
      question: '¿Cuál es tu color favorito para la ropa?',
      options: ['Rojo', 'Azul', 'Negro']
    },
    {
      question: '¿Qué talla prefieres usar?',
      options: ['Pequeña', 'Mediana', 'Grande']
    }
  ];

  // Permitir claves dinámicas en las respuestas
  answers: { [key: string]: string } = {}; // Usa un índice de tipo string

  // Índice de la pregunta actual
  currentQuestion = 0;

  // Variable para almacenar el resultado de la imagen y recomendación
  resultImage: string = '';
  recommendedItem: string = '';

  // Función para manejar la selección de respuestas
  selectAnswer(questionIndex: number, answer: string) {
    // Almacenar la respuesta usando una clave dinámica
    this.answers[`question${questionIndex + 1}`] = answer;

    // Avanzar a la siguiente pregunta
    this.currentQuestion++;

    // Si se ha respondido todas las preguntas, mostrar el resultado
    if (this.currentQuestion === this.questions.length) {
      this.showResult();
    }
  }

  // Lógica para mostrar el resultado final
  showResult() {
    // Combinaciones posibles de respuestas
    if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color azul en talla mediana.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color azul en talla pequeña.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color azul en talla grande.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color rojo en talla mediana.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color rojo en talla pequeña.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color rojo en talla grande.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color negro en talla mediana.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color negro en talla pequeña.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else if (this.answers['question1'] === 'Casual' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos una camiseta casual de color negro en talla grande.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color azul en talla mediana.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color azul en talla pequeña.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color azul en talla grande.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color rojo en talla mediana.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color rojo en talla pequeña.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color rojo en talla grande.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color negro en talla mediana.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color negro en talla pequeña.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else if (this.answers['question1'] === 'Elegante' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos una camisa elegante de color negro en talla grande.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo azul en talla mediana.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo azul en talla pequeña.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Azul' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo azul en talla grande.';
      this.resultImage = 'assets/camisetanb-removebg-preview.png'; // Imagen azul
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo rojo en talla mediana.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo rojo en talla pequeña.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Rojo' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo rojo en talla grande.';
      this.resultImage = 'assets/conjuntorojo-removebg-preview.png'; // Imagen roja
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Mediana') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo negro en talla mediana.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Pequeña') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo negro en talla pequeña.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else if (this.answers['question1'] === 'Deportiva' && this.answers['question2'] === 'Negro' && this.answers['question3'] === 'Grande') {
      this.recommendedItem = 'Te recomendamos un conjunto deportivo negro en talla grande.';
      this.resultImage = 'assets/camisetanegra-removebg-preview.png'; // Imagen negra
    } else {
      this.recommendedItem = 'Te recomendamos una prenda que combine con tus gustos. ¡Sigue explorando!';
      this.resultImage = 'assets/logo.png'; // Imagen por defecto
    }
  }
  
  
  

  // Función para reiniciar el test
  restartTest() {
    this.answers = {};
    this.currentQuestion = 0;
    this.resultImage = '';
    this.recommendedItem = '';
    
  }
}
