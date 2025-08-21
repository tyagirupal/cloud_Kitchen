import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { Auth } from './auth';
import { Login } from './login/login';
import { SignUp } from './sign-up/sign-up';
// import { Contact } from './contact/contact';


@NgModule({
  declarations: [
    Auth,
    Login,
    SignUp,
    // Contact
  ],
  imports: [
    CommonModule,
    AuthRoutingModule
  ]
})
export class AuthModule { }
