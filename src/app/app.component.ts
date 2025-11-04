import { Component, effect, inject, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoComponent } from './todo/todo.component';
import { TodoService } from './todo/todo.service';

@Component({
  selector: 'app-root',
  imports: [TodoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
todoSvc = inject(TodoService);

ngOnInit(){
  const raw = localStorage.getItem('todos');
  if(raw){
 try { this.todoSvc.setAll(JSON.parse(raw)); } catch {}
  }
    effect(() => {
      const snapshot = this.todoSvc.todos(); // reading makes this effect run when todos change
      localStorage.setItem('todos', JSON.stringify(snapshot));
    });

}


}
