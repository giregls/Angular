import { Routes } from '@angular/router';
import { Homepage_Index } from './homepage/index/index';
import { Affiche } from './homepage/affiche/affiche';
import { Prog } from './prog/prog';
import { Histoire } from './histoire/histoire';
import { Login } from './login/login';
import { Register } from './register/register';
import { Admin } from './admin/admin';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: Homepage_Index },
  { path: 'affiche/:id', component: Affiche },
  { path: 'prog', component: Prog },
  { path: 'histoire', component: Histoire },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'admin', component: Admin, canActivate: [authGuard] },
  // route par défaut (pas de page 404 pour l'instant)
  { path: '**', component: Homepage_Index },
];
