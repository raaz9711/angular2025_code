import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';
import { User } from './user';
import { ApiService } from './api.service';
import { NgFor, NgIf } from '@angular/common';
import { LogService } from './log.service';
import { MockLogService } from './mock-log.service';
import { CardComponent } from './contentProject/child';
import { ParentComponent } from "./contentProject/parent";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf, NgFor, CardComponent, ParentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [ { provide: LogService, useClass: MockLogService }]
})
export class AppComponent {
users: User[] = [];
  error: string = '';
  private subscription: Subscription = new Subscription();

  constructor(private userService: ApiService, private logService: LogService) {
    console.log('AppComponent initialized', typeof this.userService);
  }

  ngOnInit() {
    // Optional: load on init
    // this.loadUsers();
    this.logService.Log('AppComponent OnInit executed');
  }

  loadUsers() {
    this.error = '';
    this.users = [];

    const sub = this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        console.log('Users loaded successfully');
      },
      error: (err) => {
        this.error = err.message;
      },
      complete: () => {
        console.log('Request completed');
      }
    });

    this.subscription.add(sub); // Track for cleanup
  }

  cancel() {
    this.subscription.unsubscribe();
    console.log('All subscriptions cancelled');
    this.subscription = new Subscription(); // Reset
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
