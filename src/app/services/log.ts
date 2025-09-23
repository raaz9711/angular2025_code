import { Injectable } from '@angular/core';
@Injectable({
providedIn: 'root' // tells Angular how to provide this service
})


export class LoggerService {
    log(msg : string) {
        console.log(`[LOG] ${msg}`);
    }
    warn(msg : string) {
        console.warn(`[WARN] ${msg}`);
    }
    error(msg : string) {
        console.error(`[Error] ${msg}`);
    }
}