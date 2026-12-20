
import { Directive, Input, HostBinding } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovieDirective {

  @Input() appTrendingMovie: number = 0;

  @HostBinding('style.border')
  get trendingBorder() {

    return this.appTrendingMovie >= 8.5
      ? '3px solid gold'
      : '1px solid transparent';

  }

}
