import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LifecycleComponent } from "./lifecycle/lifecycle.component";
import { DashboardComponent } from "./dashboard/dashboard.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LifecycleComponent, DashboardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'code2025';

  val = "some";

  callFun(){
    this.val += 's';
  }

}
