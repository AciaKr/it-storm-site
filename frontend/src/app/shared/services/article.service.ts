import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

import {ArticleCardType, ArticlesType} from "../../../types/article-card.type";
import {environment} from "../../../environments/environment";
import {CategoryType} from "../../../types/category.type";
import {ActiveParamsType} from "../../../types/active-params.type";
import {ArticleType} from "../../../types/article.type";
import {DefaultResponseType} from "../../../types/default-response.type";


@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  constructor(private http: HttpClient) { }

  getBestArticles(): Observable<ArticleCardType[] | DefaultResponseType> {
    return this.http.get<ArticleCardType[] | DefaultResponseType>(environment.apiUrl + 'articles/top');
  }

  getCategoriesArticles(): Observable<CategoryType[] | DefaultResponseType> {
    return this.http.get<CategoryType[] | DefaultResponseType>(environment.apiUrl + 'categories');
  }

  getArticles(params: ActiveParamsType): Observable<ArticlesType | DefaultResponseType> {
    return this.http.get<ArticlesType | DefaultResponseType>(environment.apiUrl + 'articles', {
      params: params
    });
  }

  getArticle(url: string): Observable<ArticleType | DefaultResponseType> {
    return this.http.get<ArticleType | DefaultResponseType>(environment.apiUrl + 'articles/' + url);
  }

  getRelatedArticles(url: string): Observable<ArticleCardType[] | DefaultResponseType> {
    return this.http.get<ArticleCardType[] | DefaultResponseType>(environment.apiUrl + 'articles/related/' + url);
  }
}
