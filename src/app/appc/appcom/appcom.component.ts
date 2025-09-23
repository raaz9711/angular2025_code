import { Component } from '@angular/core';
import { CounterService } from '../../services/counter';

@Component({
  selector: 'app-appcom',
  imports: [],
  templateUrl: './appcom.component.html',
  styleUrl: './appcom.component.css'
})
export class AppcomComponent {

      counter = 0;
      constructor(private _counter : CounterService) {
          this.counter = _counter.get();
      }
  
      incr() {
          this._counter.update();
          this.counter = this._counter.get();
  
      }
}
