import { Component, input } from '@angular/core';
import { IonButton, IonIcon, IonItem } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, removeOutline } from 'ionicons/icons';

@Component({
  imports: [IonButton, IonIcon, IonItem],
  selector: 'fn-quantitystepper-pablo',
  styleUrl: './quantitystepper-pablo.component.scss',
  templateUrl: './quantitystepper-pablo.component.html',
})
export class QuantitystepperPabloComponent {

  constructor() {
    addIcons({ addOutline, removeOutline });
  }

  quantity = input.required<number>();
  max:number=10;
  min:number=0;


  canAdd():boolean{
    return this.quantity()! < this.max;
  }

  canDecrease():boolean{
    return this.quantity()! > this.min;
  }

  addQuantity(){
    this.quantity()! + 1;
  }

  decreaseQuantity(){
    this.quantity()! - 1;
  }
}
