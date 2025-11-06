import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DefaultChildComponent } from './app-default-child';
import { OnPushChildComponent } from './app-on-push-child';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DefaultChildComponent, OnPushChildComponent],
  template: `
    <h2>Parent Component (App Root)</h2>
    <p>Parent Counter: {{ parentCounter }}</p>
    <button (click)="incrementParentCounter()">Increment Parent Manually</button>

    <hr>
    <!-- Child 1 uses the default strategy -->
    <app-default-child [data]="sharedData"></app-default-child>
    
    <hr>
    <!-- Child 2 uses the OnPush strategy -->
    <app-on-push-child [data]="sharedData"></app-on-push-child>,
  `,
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'code2025';
  parentCounter = 0;
  sharedData = { count: 0 };

  constructor() {
    // Automatically increment a counter every second to trigger change detection
    setInterval(() => {
      this.parentCounter++;
      
      // We must create a *new* object reference to trigger OnPush component checks properly
      this.sharedData = { count: this.parentCounter }; 
    }, 10000);
  }

  incrementParentCounter() {
    this.parentCounter++;
    // When manually clicking, we don't update the 'sharedData' input, 
    // which helps illustrate the difference in how the children behave.
  }
}
