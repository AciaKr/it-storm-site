import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule} from "@angular/router";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatTooltipModule} from "@angular/material/tooltip";
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

import { ArticleCardComponent } from './components/article-card/article-card.component';
import { ModalComponent } from './components/modal/modal.component';
import { LoaderComponent } from "./components/loader/loader.component";
import { CommentCardComponent } from './components/comment-card/comment-card.component';



@NgModule({
  declarations: [
    ArticleCardComponent,
    ModalComponent,
    LoaderComponent,
    CommentCardComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatTooltipModule,
    ReactiveFormsModule,
    NgxMaskDirective,
    NgxMaskPipe,
    RouterModule,
  ],
  exports: [
    ArticleCardComponent,
    ModalComponent,
    LoaderComponent,
    CommentCardComponent
  ],
  providers: [provideNgxMask()]
})
export class SharedModule { }
