import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

import {environment} from "../../../environments/environment";
import {DefaultResponseType} from "../../../types/default-response.type";
import {CommentAddingType, CommentsType} from "../../../types/comment.type";
import {ArticleCommentActionType, CommentActionType} from "../../../types/comment-action.type";



@Injectable({
  providedIn: 'root'
})
export class CommentService {

  constructor(private http: HttpClient) { }

  getComments(offset: number, id: string): Observable<CommentsType | DefaultResponseType> {
    return this.http.get<CommentsType | DefaultResponseType>(environment.apiUrl + 'comments' + '?offset=' + offset + '&article=' + id);
  }

  addComment(data: CommentAddingType): Observable<DefaultResponseType> {
    return this.http.post<DefaultResponseType>(environment.apiUrl + 'comments', data);
  }

  applyCommentAction(commentId: string, data: CommentActionType): Observable<DefaultResponseType> {
    return this.http.post<DefaultResponseType>(environment.apiUrl + 'comments/' + commentId + '/apply-action', data);
  }

  getArticleCommentActionsForUser(articleId: string): Observable<DefaultResponseType | ArticleCommentActionType[]> {
    return this.http.get<DefaultResponseType | ArticleCommentActionType[]>(environment.apiUrl + 'comments/article-comment-actions?articleId=' + articleId);
  }

  getActionsForComment(commentId: string): Observable<DefaultResponseType | ArticleCommentActionType[]> {
    return this.http.get<DefaultResponseType | ArticleCommentActionType[]>(environment.apiUrl + 'comments/' + commentId + '/actions');
  }
}
