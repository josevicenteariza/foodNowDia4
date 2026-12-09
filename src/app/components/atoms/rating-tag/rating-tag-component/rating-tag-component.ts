import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';


@Component({
  imports: [DecimalPipe, IonIcon],
  selector: 'fn-rating-tag-component',
  styles: ``,
  template: `<span class="rating"> <ion-icon name="star-outline" aria-hidden="true" /> {{ rate() | number: '1.1-1' }}</span>`,
})
export class RatingTagComponent {
  rate = input.required<number>();
}
