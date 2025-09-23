import { Component } from '@angular/core';
import { CounterService } from './counter';

@Component({
  selector: 'app-b',
  template: `
    <div> B - {{counter}} </div>
    <br>
    <button (click)="incr()">Increment B</button>
  `
})

export class AppB {
    
    counter = 0;
    constructor(private _counter : CounterService) {
        this.counter = _counter.get();
    }

    incr() {
        this._counter.update();
        this.counter = this._counter.get();
    }
    
}