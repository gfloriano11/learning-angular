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
  idButton = 'myButtonId'

  updateBoolean(value: boolean){
    this.myBoolean = value;
  }
}
