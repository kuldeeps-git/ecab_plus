import { Component, OnInit, ViewChild } from '@angular/core';
import { DropzoneComponent } from 'ngx-dropzone-wrapper';

@Component({
  selector: 'app-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.scss']
})
export class FormsComponent implements OnInit {

  constructor() { }
  @ViewChild('ref') dropzoneRef: DropzoneComponent;
  errorMessage: string = '';



  onDropzoneError(event: any) {
    if (event[0].type === 'error' && event[0].name === 'maxFileSize') {
      this.errorMessage = 'File size exceeded the maximum limit';
    } else {
      this.errorMessage = 'An error occurred during file upload';
    }
  }

  resetDropzone(event: any): void {
    event.preventDefault();
    console.log("dsdfsfds");
    console.log(event);
    console.log(this.dropzoneRef);
    if (this.dropzoneRef && this.dropzoneRef.directiveRef) {
      this.dropzoneRef.directiveRef.reset(); // Reset the Dropzone component
      this.errorMessage = ''; // Clear the error message
    }
  }

  toggleRightSidebar() {
    document.querySelector('#form-add').classList.toggle('open');
  }

  closeFormSidebar() {

    document.querySelector('#form-add').classList.remove('open');

  }
  // toggleThemeSettings() {
  //   document.querySelector('#theme-settings').classList.toggle('open');
  // }
  ngOnInit() {
  }

}
