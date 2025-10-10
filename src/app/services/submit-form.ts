import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SubmitForm {
  constructor(){}

  sendInfoToBackend(info: string){
    console.log("Saving...");
  }
}
