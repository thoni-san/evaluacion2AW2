import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './nav-bar.html',
})
export class NavBar {

  constructor(private auth: AuthService, private router: Router) {}

  get isLogged(){
    return this.auth.isLogged();
  }

  logout(){
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}