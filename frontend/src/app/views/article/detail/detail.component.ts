import {Component, OnInit} from '@angular/core';
import {Subject} from "rxjs";
import {ActivatedRoute, Params} from "@angular/router";

import {ArticleService} from "../../../shared/services/article.service";
import {ArticleType} from "../../../../types/article.type";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {ArticleCardType} from "../../../../types/article-card.type";
import {CommentType} from "../../../../types/comment.type";


@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit {

  article: ArticleType;
  article$: Subject<ArticleType> = new Subject<ArticleType>();
  relatedArticles: ArticleCardType[] = [];

  constructor(private activatedRoute: ActivatedRoute,
              private articleService: ArticleService) {
    this.article = {
      text: '',
      comments: [],
      commentsCount: 0,
      id: '',
      title: '',
      description: '',
      image: '',
      date: '',
      category: '',
      url: ''
    }
  }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params: Params): void => {
      this.articleService.getArticle(params['url'])
        .subscribe((data: ArticleType | DefaultResponseType): void => {
          if ((data as DefaultResponseType).error !== undefined) {
            const error: string = (data as DefaultResponseType).message;
            throw new Error(error);
          }

          this.article = data as ArticleType;
          this.article$.next(data as ArticleType);
        });

      this.articleService.getRelatedArticles(params['url'])
        .subscribe((data: ArticleCardType[] | DefaultResponseType): void => {
          if ((data as DefaultResponseType).error !== undefined) {
            const error: string = (data as DefaultResponseType).message;
            throw new Error(error);
          }
          this.relatedArticles = data as ArticleCardType[];
        });
    });
  }
}
