import {Component, HostListener, OnInit} from '@angular/core';
import {ActivatedRoute, Params, Router} from "@angular/router";
import {debounceTime, Subject} from "rxjs";

import {ArticleCardType, ArticlesType} from "../../../../types/article-card.type";
import {AppliedFilterType} from "../../../../types/applied-filter.type";
import {CategoryType} from "../../../../types/category.type";
import {ActiveParamsType} from "../../../../types/active-params.type";
import {ArticleService} from "../../../shared/services/article.service";
import {ActiveParamsUtils} from "../../../shared/utils/active-params.utils";
import {DefaultResponseType} from "../../../../types/default-response.type";


@Component({
  selector: 'app-articles',
  templateUrl: './articles.component.html',
  styleUrls: ['./articles.component.scss']
})
export class ArticlesComponent implements OnInit {

  articles: ArticleCardType[] = [];
  articles$: Subject<ArticleCardType[]> = new Subject<ArticleCardType[]>();
  categoriesTypes: CategoryType[] = [];
  activeParams: ActiveParamsType = {categories: []};
  appliedFilters: AppliedFilterType[] = [];
  filterOpen: boolean = false;
  pages: number[] = [];

  constructor(private router: Router,
              private articleService: ArticleService,
              private activatedRoute: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.processCatalog();
  }

  removeAppliedFilter(appliedFilter: AppliedFilterType): void {
    this.activeParams.categories = this.activeParams.categories.filter((category: string): boolean => category !== appliedFilter.urlParam);

    for (let i: number = 0; i < this.categoriesTypes.length; i++) {
      this.categoriesTypes[i].active = false;
      this.activeParams.categories.forEach(url => {
        this.categoriesTypes[i].active = this.categoriesTypes[i].url === url;
      });
    }

    this.activeParams.page = 1;
    this.router.navigate(['/articles'], {
      queryParams: this.activeParams
    });
  }

  toggleFiltering(): void {
    this.filterOpen = !this.filterOpen;
  }

  updateFilterParam(url: string, active: boolean | undefined): void {
    const checkedFilter: boolean = active === undefined ? true : (active ? !active : !active);

    this.categoriesTypes.find((item: CategoryType): void => {
      if (item.url === url) {
        item.active = checkedFilter;
      }
    });

    if (this.activeParams.categories.length) {
      const existingTypeParams: string | undefined = this.activeParams.categories.find((item: string): boolean => item === url);
      if (existingTypeParams && !checkedFilter) {
        this.activeParams.categories = this.activeParams.categories.filter((item: string): boolean => item !== url)
      } else if (!existingTypeParams && checkedFilter) {
        this.activeParams.categories = [...this.activeParams.categories, url];
      }
    } else if (checkedFilter) {
      this.activeParams.categories = [url];
    }

    this.activeParams.page = 1;
    this.router.navigate(['/articles'], {
      queryParams: this.activeParams
    });
  }

  openPage(page: number): void {
    this.activeParams.page = page;
    this.router.navigate(['/articles'], {
      queryParams: this.activeParams
    });
  }

  openPrevPage(): void {
    if (this.activeParams.page && this.activeParams.page > 1) {
      this.activeParams.page--;
      this.router.navigate(['/articles'], {
        queryParams: this.activeParams
      });
    }
  }

  openNextPage(): void {
    if (!this.activeParams.page) {
      this.activeParams.page = 1;
    }
    if (this.activeParams.page && this.activeParams.page < this.pages.length) {
      this.activeParams.page++;
      this.router.navigate(['/articles'], {
        queryParams: this.activeParams
      });
    }
  }

  processCatalog(): void {
    this.articleService.getCategoriesArticles()
      .subscribe((data: CategoryType[] | DefaultResponseType): void => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error: string = (data as DefaultResponseType).message;
          throw new Error(error);
        }
        this.categoriesTypes = data as CategoryType[];

        this.activatedRoute.queryParams
          .pipe(
            debounceTime(500),
          )
          .subscribe((params: Params): void => {
            this.activeParams = ActiveParamsUtils.processParams(params);
            this.appliedFilters = [];
            this.activeParams.categories.forEach((url: string): void => {
              for (let i: number = 0; i < this.categoriesTypes.length; i++) {
                if (this.categoriesTypes[i].url === url) {
                  this.categoriesTypes[i].active = true;
                  this.appliedFilters.push({
                    name: this.categoriesTypes[i].name,
                    urlParam: this.categoriesTypes[i].url
                  })
                }
              }
            });

            this.articleService.getArticles(this.activeParams)
              .subscribe((data: ArticlesType | DefaultResponseType): void => {
                if ((data as DefaultResponseType).error !== undefined) {
                  const error: string = (data as DefaultResponseType).message;
                  throw new Error(error);
                }

                this.pages = [];
                for (let i: number = 1; i <= (data as ArticlesType).pages; i++) {
                  this.pages.push(i);
                }

                this.articles = (data as ArticlesType).items;
                this.articles$.next((data as ArticlesType).items);
              })
          })
      })
  }

  @HostListener('document:click', ['$event'])
  click(event: Event): void {
    if (event && (event.target instanceof HTMLElement) && (event.target as HTMLElement).className.indexOf('articles-filters') === -1
    ) {
      this.filterOpen = false;
    }
  }
}
