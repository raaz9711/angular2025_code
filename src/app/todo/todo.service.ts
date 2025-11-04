import { computed, Injectable, signal, WritableSignal } from '@angular/core';

export interface Todo {
  id:string;
  title:string;
  completed:boolean;  
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
constructor() { }
private _todos: WritableSignal<Todo[]> = signal([]);
todos = this._todos;

remaining = computed(() => this._todos().filter(todo => !todo.completed).length);

completed = computed(() => this._todos().filter(todo => todo.completed).length);

add(title:string){
  const t : Todo = {id : Date.now().toString(), title, completed:false};
  this._todos.set([...this._todos(), t])
}

remove(id:string){
  this._todos.set(this._todos().filter(t => t.id !== id));
}
toggle(id:string){
  this._todos.set(this._todos().map(t => t.id === id ? {...t, completed: !t.completed} : t));
}

setAll(todos : Todo[]){
  this._todos.set(todos);
}

}
