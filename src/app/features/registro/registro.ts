import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './registro.html'
})
export class Registro {

  username = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  registrar() {

    if(!this.username || !this.password){
      alert('Complete los campos');
      return;
    }

    this.auth.register(this.username, this.password);

    alert('Usuario creado correctamente');
    this.router.navigate(['/login']);
  }

}