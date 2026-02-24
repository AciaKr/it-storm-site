import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'compressText'
})
export class CompressTextPipe implements PipeTransform {

  transform(value: string): string {
    return value.length > 165 ? (value.slice(0, 165) + '...') : value;
  }
}
