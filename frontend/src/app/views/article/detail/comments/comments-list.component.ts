import {Component, Input, OnChanges, OnInit} from '@angular/core';
import {NgForm} from "@angular/forms";
import {MatSnackBar} from "@angular/material/snack-bar";

import {CommentsType, CommentType} from "../../../../../types/comment.type";
import {CommentService} from "../../../../shared/services/comment.service";
import {DefaultResponseType} from "../../../../../types/default-response.type";
import {AuthService} from "../../../../core/auth/auth.service";
import {ArticleType} from "../../../../../types/article.type";
import {ArticleCommentActionType} from "../../../../../types/comment-action.type";
import {ActionType} from "../../../../../types/action.type";


@Component({
  selector: 'comments-list',
  templateUrl: './comments-list.component.html',
  styleUrls: ['./comments-list.component.scss']
})
export class CommentsListComponent implements OnInit, OnChanges {

  @Input() article: ArticleType;

  isLogged: boolean = false;
  visibleComments: CommentType[] = [];
  offset: number = 3;
  limit: number = 10;
  isLoading: boolean = false;
  total: number = 0;
  commentAdding: string = '';

  constructor(private commentService: CommentService,
              private authService: AuthService,
              private _snackBar: MatSnackBar) {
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
  }

  ngOnChanges(): void {
    if (!this.article) return;
    this.isLogged = this.authService.getIsLoggedIn();

    this.total = this.article.commentsCount;
    this.offset = 3;

    if (this.isLogged) {
      this.applyActionsToComments(this.article.comments);
    } else {
      this.visibleComments = this.article.comments;
    }
  }

  get canLoadMore(): boolean {
    return this.visibleComments.length < this.total;
  }

  applyActionsToComments(comments: CommentType[]): void {
    this.commentService.getArticleCommentActionsForUser(this.article.id)
      .subscribe((data: ArticleCommentActionType[] | DefaultResponseType): void => {
        if ((data as DefaultResponseType).error !== undefined) {
          throw new Error((data as DefaultResponseType).message);
        }

        const actions = data as ArticleCommentActionType[];

        this.visibleComments = comments.map((comment: CommentType) => {
          const action: ActionType | undefined = actions.find(a => a.comment === comment.id)?.action;
          return {...comment, action};
        });
      });
  }

  onReaction(index: number): void {
    this.visibleComments = [];
    this.offset = 0;
    const countToLoad: number = index < 3 ? 3 : index + 1;
    this.loadComments(countToLoad);
  }

  loadComments(count?: number): void {
    if (this.isLoading) return;

    this.isLoading = true;

    this.commentService.getComments(this.offset, this.article.id)
      .subscribe((data: CommentsType | DefaultResponseType): void => {
        if ((data as DefaultResponseType).error) {
          this.isLoading = false;
          throw new Error((data as DefaultResponseType).message);
        }

        const newComments: CommentType[] = (data as CommentsType).comments;
        this.total = (data as CommentsType).allCount;

        if (count) {
          this.visibleComments = [...newComments.slice(0, count)];
          this.offset = count;
        } else {
          this.visibleComments = [...this.visibleComments, ...newComments];
          this.offset += this.limit;
        }

        if (this.isLogged && this.visibleComments.length > 0) {
          this.applyActionsToComments(this.visibleComments);
        }

        this.isLoading = false;
      });
  }

  addComment(commentForm: NgForm): void {
    this.commentAdding = commentForm.value.commentAdding;

    if (this.commentAdding) {
      this.commentService.addComment({
        text: this.commentAdding,
        article: this.article.id
      }).subscribe((data: DefaultResponseType): void => {
        if (data.error) {
          const error: string = data.message;
          throw new Error(error);
        }

        this.commentAdding = '';
        this.visibleComments = [];
        this.offset = 0;
        this.loadComments(3);
        this._snackBar.open(data.message);
      });
    }
  }
}
