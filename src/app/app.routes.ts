import { Routes } from '@angular/router';
import { Staff } from './features/staff/staff';
import { Login } from './features/login/login';
import { Registro } from './features/registro/registro';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  { path:'', redirectTo:'login', pathMatch:'full' },

  { path:'login', component:Login },
  { path:'registro', component:Registro },

  { path:'staff', component:Staff, canActivate:[authGuard] },

];