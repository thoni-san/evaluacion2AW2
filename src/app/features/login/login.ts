import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],   // ⭐ ESTA LÍNEA FALTABA
  templateUrl: './login.html'
})
export class Login {

  username='';
  password='';

  constructor(private auth:AuthService, private router:Router){}

  ingresar(){

    const ok = this.auth.login(this.username,this.password);

    if(ok){
      alert('Bienvenido');
      this.router.navigate(['/staff']);
    }else{
      alert('Credenciales incorrectas');
    }
  }

}