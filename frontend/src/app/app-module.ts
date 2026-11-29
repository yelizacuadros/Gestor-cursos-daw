import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { App } from './app';
import { Header } from './components/header/header';
import { Lista } from './components/lista/lista';
import { Formulario } from './components/formulario/formulario';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [
    App,
    Header,
    Lista,
    Formulario,
    Footer
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [provideHttpClient()],
  bootstrap: [App]
})
export class AppModule { }