import { Component, computed, inject } from '@angular/core';
import { TodoService } from './todo.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-todo',
  imports: [NgFor],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent {
  todoSvc = inject(TodoService);

  filter: 'all' | 'active' | 'done' = 'all';

  newTitle = '';

  filtered = computed(() => {
    const all = this.todoSvc.todos();
    console.log(all,this.filter);
    if(this.filter === 'active') return all.filter(t => !t.completed);
    if(this.filter === 'done') return all.filter(t => t.completed);
    return all;
  });

  add(text:string){
    if(text?.trim()){
      this.todoSvc.add(text.trim());
    }
  }

  remove(id :string){
    this.todoSvc.remove(id);
  }

  toggle(id : string){
    this.todoSvc.toggle(id);
  }

}
