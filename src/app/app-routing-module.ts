import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';

const routes: Routes = [
 { path: '', component: Home },
 { path: 'contact', component: Contact },
 { path: 'about', component: About },
  { path: 'auth', loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule) },
  { path: 'menu', loadChildren: () => import('./menu/menu-module').then(m => m.MenuModule) },
//  { path: 'main', loadChildren: () => import('./main/main-module').then(m => m.MainModule) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
