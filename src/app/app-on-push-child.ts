import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-on-push-child',
  // Key change: use the OnPush strategy
  changeDetection: ChangeDetectionStrategy.OnPush, 
  template: `
    <div style="border: 1px solid red; padding: 10px;">
      <h4>OnPush Strategy Child</h4>
      <p>Input Data Count: {{ data.count }}</p>
      <p>Component Checked Count: {{ checkedCount }}</p>
    </div>
  `
})
export class OnPushChildComponent {
  @Input() data: { count: number } = { count: 0 };
  checkedCount = 0;

  ngDoCheck() {
    this.checkedCount++;
    console.log('🔴 OnPush child checked', new Date());
  }
}
