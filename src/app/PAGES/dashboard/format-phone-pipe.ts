import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatPhone',
})
export class FormatPhonePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) {
      return '';
    }
    const digits = value.replace(/\D/g, '');
    const parts = digits.match(/.{1,4}/g);
    return parts ? parts.join('-') : digits;
  }
}
