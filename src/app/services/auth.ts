import { Injectable } from "@angular/core";

@Injectable({providedIn : 'root'})
export class AuthService {
    private username = '';

    setUser(name : string){
        this.username = name;
    }
    getUser(){
        return this.username
    }
}