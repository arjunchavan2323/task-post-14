import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostDashboardComponent } from './shared/component/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './shared/component/post-form/post-form.component';
import { PostCardComponent } from './shared/component/post-card/post-card.component';
import { GetconfirmComponent } from './shared/component/getconfirm/getconfirm.component';
import{MatButtonModule}from'@angular/material/button'
import{MatIconModule}from'@angular/material/icon'
import{MatSnackBarModule}from'@angular/material/snack-bar'
import { FormsModule } from '@angular/forms';
import{MatCardModule}from'@angular/material/card'
import { MatDialogModule } from "@angular/material/dialog";






@NgModule({
  declarations: [
    AppComponent,
    PostDashboardComponent,
    PostFormComponent,
    PostCardComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,MatDialogModule,
    MatSnackBarModule,
    FormsModule,
    MatCardModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
