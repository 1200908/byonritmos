import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Byonritmos | Associação cultural de Baião',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'agenda',
    title: 'Agenda | Byonritmos',
    loadComponent: () => import('./pages/agenda/agenda').then((m) => m.Agenda),
  },
  {
    path: 'associacao',
    title: 'Associação | Byonritmos',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'arquivo',
    title: 'Arquivo | Byonritmos',
    loadComponent: () => import('./pages/archive/archive').then((m) => m.Archive),
  },
  {
    path: 'arquivo/:year',
    title: 'Edição | Byonritmos',
    loadComponent: () => import('./pages/edition/edition').then((m) => m.Edition),
  },
  {
    path: 'contactos',
    title: 'Contactos | Byonritmos',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];
