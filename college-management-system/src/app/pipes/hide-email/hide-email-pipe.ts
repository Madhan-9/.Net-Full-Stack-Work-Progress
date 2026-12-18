
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideemail',
})
export class HideemailPipe implements PipeTransform {

  transform(value: string): string {
    let parts = value.split('@');
    if (parts.length !== 2) {
      return value;
    }
    let username = parts[0];
    let domain = parts[1];

    return username.charAt(0) + '*'.repeat(username.length - 1) + '@' + domain;
  }
}
