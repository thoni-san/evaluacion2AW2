import { Component } from '@angular/core';
import { FormularioComponent } from './shared/formulario/formulario';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormularioComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'evaluacionparcial1';
}
