import {Component, EventEmitter, Input, OnChanges, OnInit, Output} from '@angular/core';
import {MatSnackBar} from "@angular/material/snack-bar";
import {HttpErrorResponse} from "@angular/common/http";

import {CommentType} from "../../../../types/comment.type";
import {CommentService} from "../../services/comment.service";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {ActionType} from "../../../../types/action.type";
import {AuthService} from "../../../core/auth/auth.service";



@Component({
  selector: 'comment-card',
  templateUrl: './comment-card.component.html',
  styleUrls: ['./comment-card.component.scss']
})
export class CommentCardComponent implements OnInit, OnChanges {

  @Input() comment: CommentType;
  @Output() action: EventEmitter<void> = new EventEmitter<void>();

  protected readonly ActionType: typeof ActionType = ActionType;
  isLogged: boolean = false;
  actionType: ActionType | undefined;
  isLike: boolean = false;
  isDislike: boolean = false;
  isViolate: boolean = false;

  constructor(private commentService: CommentService,
              private authService: AuthService,
              private _snackBar: MatSnackBar) {
    this.comment = {
      id: '',
      text: '',
      date: '',
      likesCount: 0,
      dislikesCount: 0,
      user: {
        id: '',
        name: '',
      },
      action: undefined,
    }
  }

  ngOnInit(): void {  }

  ngOnChanges(): void {
    this.isLogged = this.authService.getIsLoggedIn();
    this.isLogged && this.getActionsCommentForUser();
  }

  getActionsCommentForUser(): void {
    const action: ActionType | undefined = this.comment.action;

    this.isLike = action === ActionType.like;
    this.isDislike = action === ActionType.dislike;
    this.isViolate = action === ActionType.violate;
  }

  apply(action: ActionType): void {
    if (!this.isLogged) {
      this._snackBar.open('Необходимо сначала авторизоваться');
      return;
    }

    this.actionType = action;

    switch (action) {

      case ActionType.like:
        this.isLike = !this.isLike;
        if (this.isLike) this.isDislike = false;
        break;

      case ActionType.dislike:
        this.isDislike = !this.isDislike;
        if (this.isDislike) this.isLike = false;
        break;

      case ActionType.violate:
        this.isViolate = true;
        break;
    }

    this.applyAction();
  }

  applyAction(): void {
    if (this.actionType) {
      this.commentService.applyCommentAction(this.comment.id, {action: this.actionType})
        .subscribe({
          next: (data: DefaultResponseType): void => {
            if (data.error && data.message) {
              throw new Error(data.message);
            }

            let messageSuccess: string = '';
            if (this.actionType === ActionType.violate) {
              messageSuccess = 'Жалоба отправлена';
            } else {
              this.action.emit();
              this.isLogged && this.getActionsCommentForUser();
              messageSuccess = 'Ваш голос учтен';
            }

            this._snackBar.open(messageSuccess);
          },
          error: (errorResponse: HttpErrorResponse): void => {
            if (errorResponse.error && errorResponse.error.message) {
              if (this.actionType === ActionType.violate && errorResponse.error.message === 'Это действие уже применено к комментарию') {
                errorResponse.error.message = 'Жалоба уже отправлена';
              }
              this._snackBar.open(errorResponse.error.message);
            } else {
              this._snackBar.open('Ошибка применения действия к комментарию');
            }
          }
        });
    }
  }
}
