import {AfterViewInit, Component} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {ViewportScroller} from "@angular/common";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit {

  constructor(private activatedRoute: ActivatedRoute,
              private viewportScroller: ViewportScroller) {
  }

  ngAfterViewInit(): void {
    this.activatedRoute.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout((): void => this.viewportScroller.scrollToAnchor(fragment), 200);
      }
    });
  }
}
