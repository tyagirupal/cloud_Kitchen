import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './navbar/navbar';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { FormsModule } from '@angular/forms';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { About } from './about/about';
import {MatIconModule} from '@angular/material/icon';
@NgModule({
  declarations: [
    App,
    Navbar,
    Home,
    Contact,
    About
  ],
  imports: [
    FormsModule,
    MatIconModule,
    BrowserModule,
    AppRoutingModule,
    MatSnackBarModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App] 
})
export class AppModule { }
