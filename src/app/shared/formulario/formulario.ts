import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.html',
  styleUrls: ['./formulario.css']
})
export class FormularioComponent {
  username = '';
  password = '';

  onSubmit() {
    // ejemplo simple: guardar en localStorage (puedes reemplazar por tu lógica)
    console.log('registro->', this.username, this.password);
    localStorage.setItem(this.username, JSON.stringify({ username: this.username, password: this.password }));
    alert('Registro guardado localmente');
  }
}