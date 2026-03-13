import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ProductComponent } from './product-component/product-component';
import { HomeComponent } from './home-component/home-component';
import { FooterComponet } from './footer-componet/footer-componet';
import { NavBarComponent } from './nav-bar-component/nav-bar-component';
import { ClientComponent } from './client-component/client-component';
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    ProductComponent,
    HomeComponent,
    FooterComponet,
    NavBarComponent,
    ClientComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    ReactiveFormsModule,
   
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
      provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
