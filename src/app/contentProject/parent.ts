// gen code for one file component

import { Component } from "@angular/core";
import { CardComponent } from "./child";
import { NgFor } from "@angular/common";

@Component({
  selector: 'app-parent',
  imports: [CardComponent,NgFor],
  template: `
@for (item of arr; track item) {
  <app-card>
  <h2>Welcome!</h2>
  <p>This is custom content inside the card. {{ item }}</p>
</app-card>
  }`,
})
export class ParentComponent {
     arr = [1,2,3];
}