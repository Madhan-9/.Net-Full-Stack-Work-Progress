import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideno',
})
export class HidenoPipe implements PipeTransform {
  transform(value: number): string {
    let stringValue = "" + value + "".toString();
    console.log(stringValue.length);
    stringValue = stringValue.substring(6,10);//908765  4321
    return "*".repeat(6).concat(stringValue);
  }
}
