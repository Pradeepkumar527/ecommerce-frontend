import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProductList } from './components/product-list/product-list';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ProductService } from './services/productService';

@NgModule({
  declarations: [App, ProductList],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(withEventReplay()),ProductService, provideHttpClient(withFetch())],
  bootstrap: [App],
})
export class AppModule {}
