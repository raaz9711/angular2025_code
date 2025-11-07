import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MockLogService {

  constructor() { }
 Log(message: string) {
    console.log(`MockLogService: ${message}`);
  }
}
