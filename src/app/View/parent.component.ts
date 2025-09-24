// app.component.ts
import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { TodoListComponent } from './child.component';

@Component({
  selector: 'app-parent',
    imports: [TodoListComponent],
  template: `
    <input #todoInput type="text" placeholder="Add to-do">
    <button (click)="addTodo()">Add</button>
    <button (click)="clearTodos()">Clear List</button>
    <app-todo-list [todos]="todos"></app-todo-list>
    <button (click)="removeLastItem()">Remove Last Item</button>
  `
})
export class ParentComponent implements AfterViewInit {
  @ViewChild('todoInput', { static: false }) todoInput!: ElementRef;
  @ViewChild(TodoListComponent, { static: false }) todoList!: TodoListComponent;

  todos: string[] = [];

  ngAfterViewInit() {
    this.todoInput.nativeElement.focus(); // Focus input on init
  }

  addTodo() {
    const value = this.todoInput.nativeElement.value;
    if (value) {
      this.todos.push(value);
      this.todoInput.nativeElement.value = ''; // Clear input
      this.todoInput.nativeElement.focus(); // Refocus input
    }
  }

  removeLastItem() {
    this.todoList.todos.pop();
    this.todoInput.nativeElement.focus(); // Focus input after removal
  }

  clearTodos() {
    this.todoList.clearList();
    this.todoInput.nativeElement.focus(); // Focus input after clearing
  }
}