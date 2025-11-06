import { Component, Input, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-default-child',
  template: `
    <div style="border: 1px solid blue; padding: 10px;">
      <h4>Default Strategy Child</h4>
      <p>Input Data Count: {{ data.count }}</p>
      <p>Component Checked Count: {{ checkedCount }}</p>
    </div>
  `
})
export class DefaultChildComponent {
  @Input() data: { count: number } = { count: 0 };
  checkedCount = 0;

  // Angular calls this lifecycle hook whenever it runs change detection on this component
  ngDoCheck() {
    this.checkedCount++;
    console.log('🔵 Default child checked', new Date());
  }
}
