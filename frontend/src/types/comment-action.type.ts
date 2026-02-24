import {ActionType} from "./action.type";

export type ArticleCommentActionType = {
  comment: string;
  action: ActionType
}

export type CommentActionType = {
  action: ActionType
}
