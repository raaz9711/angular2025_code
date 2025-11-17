import { Component, OnInit } from '@angular/core';
import { HttpcallService } from '../httpcall.service';
import { Post } from '../post';
import { NgFor } from '@angular/common';
import { interval, Subject, switchMap, takeUntil } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  imports: [NgFor],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  private destroy$ = new Subject<void>();
posts : Post[] = [];
  constructor(private httpcallService: HttpcallService) {}

  ngOnInit() {
interval(2000)
      .pipe(
        takeUntil(this.destroy$),           // Auto-unsubscribe
        switchMap(() => this.httpcallService.getPosts()) // Cancel previous HTTP
      )
      .subscribe({
        next: (response) => {this.posts = response , console.log('Posts reloaded', this.posts);},
        error: (err) => console.error('Reload failed', err)
      });
  }


  ngOnDestroy() {
    console.log("===== ngOnDestroy in DashboardComponent ======= ",Date.now())
    this.destroy$.next();
    this.destroy$.complete();
  }

}