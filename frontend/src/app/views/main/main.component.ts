import {Component, OnInit, ViewChild} from '@angular/core';
import {CarouselComponent, OwlOptions} from "ngx-owl-carousel-o";

import {ServiceType} from "../../../types/service.type";
import {SERVICE_DATA} from "../../../data/service.data";
import {ArticleService} from "../../shared/services/article.service";
import {ArticleCardType} from "../../../types/article-card.type";
import {ReviewType} from "../../../types/review.type";
import {REVIEWS_DATA} from "../../../data/review.data";
import {ModalService} from "../../shared/services/modal.service";
import {DefaultResponseType} from "../../../types/default-response.type";
import {TypeType} from "../../../types/type.type";


@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit {

  @ViewChild("carouselSlides") carouselSlides!: CarouselComponent;
  optionsCarouselSlides: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: true,
    dotsData: false,
    navSpeed: 700,
    navText: ['', ''],
    nav: false,
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      740: {
        items: 1
      },
      940: {
        items: 1
      }
    },
  };

  services: ServiceType[] = SERVICE_DATA;
  articles: ArticleCardType[] = [];
  reviews: ReviewType[] = REVIEWS_DATA;

  @ViewChild("carouselReviews") carouselReviews!: CarouselComponent;
  optionsCarouselReviews: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    margin: 26,
    navText: ['', ''],
    nav: false,
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 1
      },
      740: {
        items: 2
      },
      940: {
        items: 3
      }
    },
  };

  type: TypeType = TypeType.order;

  constructor(private articleService: ArticleService,
              private modalService: ModalService) {
  }

  ngOnInit(): void {
    this.articleService.getBestArticles()
      .subscribe((data: ArticleCardType[] | DefaultResponseType): void => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error: string = (data as DefaultResponseType).message;
          throw new Error(error);
        }
        this.articles = data as ArticleCardType[];
      })
  }

  openModalOrder(service: string, event?: MouseEvent): void {
    if (event) {
      (event.target as HTMLElement).blur();
    }

    this.modalService.open({
      type: this.type,
      service
    });
  }
}
