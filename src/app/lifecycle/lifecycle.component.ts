import { Component, inject, input, OnChanges, SimpleChange, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  templateUrl: './lifecycle.component.html',
  styleUrl: './lifecycle.component.css'
})
export class LifecycleComponent implements OnChanges {

  a = 12;

  inputValues = input('');

  constructor() {
    this.a = 0;
    console.log('In Ctor',this.a)
  }

  ngOnChanges(changes : SimpleChanges){
    console.log('ngOnChanges ======> ')
 for (const inputName in changes) {
      const inputValues = changes[inputName];
      console.log(`Previous ${inputName} == ${inputValues.previousValue}`);
      console.log(`Current ${inputName} == ${inputValues.currentValue}`);
      console.log(`Is first ${inputName} change == ${inputValues.firstChange}`);
    }
  }

  ngOnInit(){
    console.log("===== ngOnInit ======= ")
  }

  ngDoCheck(){
    console.log("===== ngDoCheck ======= ")
    this.a++;
  }

  ngAfterContentInit() {
    console.log("===== ngAfterContentInit ======= ")

  }
ngAfterContentChecked() {
    console.log("===== ngAfterContentChecked ======= ")
}

ngAfterViewInit() {
    console.log("===== ngAfterViewInit ======= ")
}

ngAfterViewChecked() {
    console.log("===== ngAfterViewChecked ======= ")
}

ngOnDestroy() {
    console.log("===== ngOnDestroy ======= ")

}

}
