import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {

  login(username:string,password:string){
    const user = localStorage.getItem(username);

    if(!user) return false;

    const data = JSON.parse(user);
    if(data.password === password){
      localStorage.setItem('session',username);
      return true;
    }
    return false;
  }

  register(username:string,password:string){
    localStorage.setItem(username,JSON.stringify({username,password}));
  }

  isLogged(){
    return localStorage.getItem('session') !== null;
  }

  logout(){
    localStorage.removeItem('session');
  }

}