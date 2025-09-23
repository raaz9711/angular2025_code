import { Component } from '@angular/core';
import { CounterService } from './counter';

@Component({
  selector: 'app-a',
  template: `
    <div> A - {{counter}} </div>
    <br>
    <button (click)="incr()">Increment A </button>
  `
})

export class AppA {
    
    counter = 0;
    constructor(private _counter : CounterService) {
        this.counter = _counter.get();
    }

    incr() {
        this._counter.update();
        this.counter = this._counter.get();

    }
    
}