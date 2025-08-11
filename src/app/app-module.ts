import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { UserProfile } from './components/user-profile/user-profile';
import { DeveloperList } from './components/developer-list/developer-list';
import { ApiTest } from './components/api-test/api-test';
import { Login } from './components/login/login';
import { Notifications } from './components/notifications/notifications';

@NgModule({
  declarations: [
    App,
    UserProfile,
    DeveloperList,
    ApiTest,
    Login,
    Notifications
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }
