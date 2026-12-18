import { Pipe, PipeTransform } from '@angular/core';
import { ConcatPipe } from './../concat/concat-pipe';

@Pipe({
  name: 'reverse',
  standalone:true
})
export class ReversePipe implements PipeTransform {
  transform(value: string, ...args: any[]):string {
    return value.split("").reverse().join("");
  }
}

