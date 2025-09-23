import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'any' })

export class CounterService {
    private counter = 0;

    update(){
        this.counter++;
    }
    get(){
        return this.counter;
    }
} 
