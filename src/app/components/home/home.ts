import { Component, inject, Input } from '@angular/core';
import { SubmitForm } from '../../services/submit-form';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  private submitForm = inject(SubmitForm);
  myBoolean = true;
  name = 'Gustavo';
  idButton = 'myButtonId';
  numbers = [1, 2, 3, 4, 5];

  @Input("buttonTitle") buttonProp!: string;

  updateBoolean(value: boolean){
    this.myBoolean = value;
  }

  submit(){
    this.submitForm.sendInfoToBackend("enviando informacao");
  }
}
