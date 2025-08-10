import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';

@Component({
  selector: 'app-searchInput',
  templateUrl: './searchInput.component.html',
  styleUrls: ['./searchInput.component.scss']
})

export class SearchInputComponent implements OnInit {



  @Input() searchData: string[];
  @Output() selectItem = new EventEmitter<string>();

  constructor() { }

  ngOnInit() {
  }
  searchControl = new FormControl();
  showHint = true;

  searchItem = (text$: Observable<string>): Observable<string[]> => {
    return text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map(
        (term) =>
          term === ''
            ? []
            : this.searchData.filter((item) =>
              item.toLowerCase().includes(term.toLowerCase())
            )
      )
    );
  };

  inputFormatter = (item: string): string => {
    return item ? item.charAt(0).toUpperCase() + item.slice(1) : '';
  };

  resultFormatter = (item: any): string => {
    // Define how you want to format the displayed value
    return item ? item.toUpperCase() : '';
  };

  onItemSelected(item: string): void {
    this.selectItem.emit(item);
  }
}
