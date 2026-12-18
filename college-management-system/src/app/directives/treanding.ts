import { Directive, ElementRef,OnInit,Input } from '@angular/core';


@Directive({
  selector: '[appTreanding]',
})
export class Treanding implements OnInit {
  @Input('movieTreading') movieRating: number = 0;

  constructor(private el:ElementRef) {}

  ngOnInit(): void {
    if(this.movieRating >= 8.5) {
      this.el.nativeElement.style.border = "3px solid green"
    } else {
      this.el.nativeElement.style.border = "1px solid yellow"
    }
  }
}
