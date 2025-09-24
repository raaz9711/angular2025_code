// todo-list.component.ts
import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-todo-list',
  imports: [NgFor],
  template: `
    <ul>
      <li *ngFor="let item of todos">{{ item }}</li>
    </ul>
  `
})
export class TodoListComponent {
  @Input() todos: string[] = [];

  clearList() {
    this.todos = [];
  }

}