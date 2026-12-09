import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';


@Component({
  imports: [DecimalPipe, IonIcon],
  selector: 'fn-deliveryTime-tag-component',
  styles: ``,
  template: `<span class="deliveryTime"> <ion-icon name="time-outline" aria-hidden="true" /> {{ time() | number: '1.1-1' }}</span>`,
})
export class deliveryTimeTagComponent {
  time = input.required<number>();
}
