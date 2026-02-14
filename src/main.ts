import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app'; // ✔ CORRECTO

bootstrapApplication(AppComponent)
  .catch(err => console.error(err));
