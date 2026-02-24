import {Component, Input, OnInit} from '@angular/core';

import {ArticleCardType} from "../../../../types/article-card.type";


@Component({
  selector: 'article-card',
  templateUrl: './article-card.component.html',
  styleUrls: ['./article-card.component.scss']
})
export class ArticleCardComponent implements OnInit {

  @Input() article: ArticleCardType;

  constructor() {
    this.article = {
      id: '',
      title: '',
      description: '',
      image: '',
      date: '',
      category: '',
      url: ''
    }
  }

  ngOnInit(): void {  }

}
