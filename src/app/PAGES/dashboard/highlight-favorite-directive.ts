import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[appHighlightFavorite]',
})
export class HighlightFavoriteDirective {
  @Input('appHighlightFavorite') favorite = false;

  @HostBinding('style.backgroundColor')
  get background() {
    return this.favorite ? '#fef9c3' : '';
  }
}
