import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoggerService } from './services/log';
import { AuthService } from './services/auth';
import { AppA } from "./services/appA.component";
import { AppB } from './services/appB.component';
import { AppcomComponent } from "./appc/appcom/appcom.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppA, AppB, AppcomComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'code2025';

  /**
   *
   */
  constructor(private _log : LoggerService , private auth : AuthService )  {
    this.auth.setUser('Raj Kumar')
  }

  log(m:string){
    this._log.log(m)
    this.auth.setUser('Rajesh Kumar')
  }
  warn(m:string){
    this._log.warn(m);
    console.log('warn',this.auth.getUser());
    
  }
  error(m:string){
    this._log.error(m);
    console.log('error',this.auth.getUser());

  }

}
