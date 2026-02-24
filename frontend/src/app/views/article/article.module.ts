import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ArticleRoutingModule } from './article-routing.module';
import { ArticlesComponent } from './articles/articles.component';
import { DetailComponent } from './detail/detail.component';
import { CommentsListComponent } from './detail/comments/comments-list.component';
import { SharedModule } from "../../shared/shared.module";
import {FormsModule} from "@angular/forms";



@NgModule({
  declarations: [
    ArticlesComponent,
    DetailComponent,
    CommentsListComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    ArticleRoutingModule,
    FormsModule
  ]
})
export class ArticleModule { }
