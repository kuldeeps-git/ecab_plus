import { Directive, ElementRef, HostListener } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appPriceInput]'
})
export class PriceInputDirective {

  constructor(private el: ElementRef, private ngControl: NgControl) { }
  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent): boolean {
    if (
      (event.key === 'e' || event.key === 'E' || event.key === '+' || event.key === '-') ||
      (this.el.nativeElement.value.includes('.') && event.key === '.')
    ) {
      event.preventDefault();
      return false;
    }
    return true;
  }

  // @HostListener('input', ['$event'])
  // onInput(event: any): void {
  //   let inputValue = event.target.value.replace(/[^0-9.]/g, '');

  //   const parts = inputValue.split('.');
  //   if (parts.length > 1) {
  //     inputValue = parts[0].substring(0, 3) + '.' + parts[1].substring(0, 2);
  //   } else {
  //     inputValue = inputValue.substring(0, 3);
  //   }
  //   event.target.value = inputValue;
  // }


  @HostListener('input', ['$event'])
  onInput(event: any): void {
    let inputValue = event.target.value.replace(/[^0-9.]/g, '');

    const parts = inputValue.split('.');
    if (parts.length > 1) {
      inputValue = parts[0].substring(0, 3) + '.' + parts[1].substring(0, 2);
    } else {
      if (parts[0].startsWith('0')) {
        inputValue = parts[0].substring(1, 3);
      } else {
        inputValue = parts[0].substring(0, 3);
      }
    }

    event.target.value = inputValue;
    this.ngControl.control.setValue(inputValue);


  }

}