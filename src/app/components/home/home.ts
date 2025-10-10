import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  myBoolean = true;
  name = 'Gustavo';
  idButton = 'myButtonId';
  numbers = [1, 2, 3, 4, 5];

  updateBoolean(value: boolean){
    this.myBoolean = value;
  }

  submit(){
    console.log("Hello, World from my button!");
  }
}
