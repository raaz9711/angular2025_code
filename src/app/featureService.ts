import { Injectable } from '@angular/core';

let nextId = 1;

@Injectable({ providedIn: 'any' })
export class FeatureService {
  id = nextId++;
  constructor() {
    console.log(`FeatureService instance created with id: ${this.id}`);
  }
}