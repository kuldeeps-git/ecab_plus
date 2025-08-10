import { Component, ElementRef, HostListener, OnInit, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { getServerBaseUrl } from '../../config';
import { DataTableResponse } from 'src/app/shared/interfaces/data-table-response';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { findRowByUserId, highlightRow, isFileExtensionAllowed, isFileSizeAllowed } from 'src/app/shared/utils/functions';
import { UserService } from './user.service';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { DataTableDirective } from 'angular-datatables';
import { UpperCasePipe } from '@angular/common';
import { CountryService } from 'src/app/shared/services/country.service';

@Component({
  selector: 'ngx-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})

export class UsersComponent implements OnInit {
  @ViewChild(DataTableDirective, { static: false }) dtElement: DataTableDirective;
  @ViewChild('addUserModel', { static: false }) addUserModelRef: TemplateRef<any>;
  dataTable = $('user-listing').DataTable()








  /***
   * @variable FormGroup
   */
  addUserForm: FormGroup;
  addCardId: string;
  cardOptions: any;
  userNameControl: AbstractControl;
  userEmailControl: AbstractControl;
  userPhoneControl: AbstractControl;
  userCountryControl: AbstractControl;
  userCountryCallingCodeControl: AbstractControl;
  userProfileControl: AbstractControl;
  selectedCountry = 'india'
  isEdit: boolean = false
  editId: string;
  deleteId: string;

  countryArr: any = [];
  countryNames: string[] = [];

  @ViewChild('userEmailInput') userEmailInput!: ElementRef;
  @ViewChild('userCountryInput') userCountryInput!: ElementRef;
  @ViewChild('userPhoneInput') userPhoneInput!: ElementRef;


  showForms: any;
  selectedFile: File | null = null;
  selectedFileName: string = '';
  fileExtensionNotAllowed: boolean = false;
  fileSizeNotAllowed: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient,
    private modalService: NgbModal, private userService: UserService,
    private router: Router,
    private route: ActivatedRoute,
    private pipeInstance: UpperCasePipe,
    private countryService: CountryService
  ) {
    this.addUserForm = this.formBuilder.group({
      userName: ['', [Validators.required, Validators.pattern('[A-Za-z]+')]],
      userEmail: ['', [Validators.required, Validators.email]],
      userPhone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      userCountry: ['india', Validators.required],
      userCountryCallingCode: ['91', Validators.required],
      userProfile: [null]
    });

    this.userNameControl = this.addUserForm.get('userName');
    this.userEmailControl = this.addUserForm.get('userEmail');
    this.userPhoneControl = this.addUserForm.get('userPhone');
    this.userCountryControl = this.addUserForm.get('userCountry');
    this.userCountryCallingCodeControl = this.addUserForm.get('userCountryCallingCode');
    this.userProfileControl = this.addUserForm.get('userProfile');

  }

  /**
   * 
   * @param event filevalidation
   */

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    this.fileExtensionNotAllowed = false;
    this.fileSizeNotAllowed = false;


    if (file && isFileExtensionAllowed(file) && isFileSizeAllowed(file, 2 * 1024 * 1024)) {
      this.fileExtensionNotAllowed = false;
      this.fileSizeNotAllowed = false;
      this.selectedFile = file;
      this.selectedFileName = file.name;
    } else if (!isFileSizeAllowed(file, 2 * 1024 * 1024) && !isFileExtensionAllowed(file)) {
      this.fileExtensionNotAllowed = true;
      this.fileSizeNotAllowed = true;
    } else if (!isFileSizeAllowed(file, 2 * 1024 * 1024)) {
      this.fileSizeNotAllowed = true;

    } else if (!isFileExtensionAllowed(file)) {
      this.fileExtensionNotAllowed = true;

    } else {
      this.selectedFile = null;
      this.selectedFileName = '';
    }

  }

  closeModal() {
    Swal.fire({
      icon: 'question',
      title: 'Confirm Close',
      text: 'Are you sure you want to Close the form?',
      showCancelButton: true,
      confirmButtonText: 'Ok',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.modalService.dismissAll();
        this.addUserForm.reset()
      }
    });
  }



  onSubmit() {

    console.log(this.addUserForm);


    if (this.addUserForm.invalid) {
      this.addUserForm.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    formData.append('userName', this.userNameControl.value);
    formData.append('userEmail', this.userEmailControl.value);
    formData.append('userCountry', this.userCountryControl.value);
    formData.append('userCountryCallingCode', this.userCountryCallingCodeControl.value);
    formData.append('userPhone', this.userPhoneControl.value);
    if (this.selectedFile) {
      formData.append('userProfile', this.selectedFile);
    }
    console.log(formData);

    Swal.fire({
      icon: 'question',
      title: 'Confirm Close',
      text: 'Are you sure you want to Submit the form?',
      showCancelButton: true,
      confirmButtonText: 'Ok',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {

        //make api call
        if (this.isEdit) {
          this.userService.updateUser(formData, this.editId).subscribe((result) => {
            if (!result.success) {
              console.log(result.errorMessage);

              let errors: any = Object.values(result.errorMessage)
              const showError = errors.map((error) => `<li>${error}</li>`).join("");

              Swal.fire({
                icon: 'error',
                title: 'Error',
                html: `<ul style="text-align: left;">${showError}</ul>`,
                showConfirmButton: false,
                timer: 3000
              });
            } else {
              console.log(result.successMessage);
              const updatedUserID = result.successMessage._id
              const updatedUserPage = result.successMessage.pageOnUserIs
              this.getPageDraw(updatedUserPage - 1)
              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'You Updatee a User successfully!',
                showConfirmButton: false,
                timer: 2000
              });
              this.modalService.dismissAll();
              this.addUserForm.reset({
                userName: '',
                userEmail: '',
                userCountry: 'india',
                userCountryCallingCode: '91',
                userPhone: '',
                userProfile: null
              });
              this.selectedFile = null;

              // const rowElement = findRowByUserId(this.dataTable, updatedUserID);
              setTimeout(() => {

                console.log(this.dataTable);
              }, 2000);

              this.dataTable.rows().every(function () {
                const rowData = this.data();
                console.log(rowData);

                // if (rowData._id === userId) {

                //     targetRow = this.node();
                //     return false; // Stop iterating
                // }
                // return true; // Continue iterating
              });


              highlightRow(this.dataTable, updatedUserID)

            }


          })
        } else {
          this.userService.addUser(formData).subscribe((result) => {
            if (!result.success) {
              console.log(result.errorMessage);

              let errors: any = Object.values(result.errorMessage)
              const showError = errors.map((error) => `<li>${error}</li>`).join("");

              Swal.fire({
                icon: 'error',
                title: 'Error',
                html: `<ul style="text-align: left;">${showError}</ul>`,
                showConfirmButton: false,
                timer: 3000
              });
            } else {
              console.log(result.successMessage);
              const addedUserID = result.successMessage._id
              const addedUserPage = result.successMessage.pageOnUserIs
              this.getPageDraw(addedUserPage - 1)
              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'You Saved a User successfully!',
                showConfirmButton: false,
                timer: 2000
              });
              this.modalService.dismissAll();
              this.addUserForm.reset({
                userName: '',
                userEmail: '',
                userCountry: 'india',
                userCountryCallingCode: '91',
                userPhone: '',
                userProfile: null
              });
              this.selectedFile = null;


              const rowIdx = this.findRowById(addedUserID);
              console.log(rowIdx);

            }

          })
        }



      } else {
        console.log("Please select DO Nothing");

      }
    });
  }


  getPageDraw(gotoPage: any): void {
    this.dtElement.dtInstance.then(async (dtInstance: DataTables.Api) => {
      dtInstance.page(gotoPage).draw(false);
    });
  }


  async findRowById(id: string): Promise<number> {
    const dataTable = this.dtElement.dtInstance;
    const filteredData = (await dataTable).rows().data().filter((row) => row.id === id);


    if (filteredData.length > 0) {
      return filteredData[0].index;
    } else {
      return -1;
    }
  }

  /**
   * @variable Table
   */
  users: any[] = []; // Holds the data for the table
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();




  toggleRightSidebar() {
    document.querySelector('#form-add').classList.toggle('open');
  }


  openAddModal(mediumModalContent) {
    this.isEdit = false
    this.userCountryControl.setValue('india')
    this.userCountryCallingCodeControl.setValue('91')

    this.modalService.open(mediumModalContent);
  }

  fetchDbCountries() {
    this.countryService.getCountry().subscribe((response) => {

      this.countryArr = response;
      this.countryArr.forEach((country: any) => {
        this.countryNames.push(country.countryName.toLowerCase())
      });
    })

  }

  ngOnInit() {


    this.fetchDbCountries()

    //for tables
    this.dtOptions = {
      pagingType: 'full_numbers',
      ordering: true, // Enable sorting
      serverSide: true,
      lengthMenu: [5, 10, 15, 25, 50, 100],
      pageLength: 5,
      processing: true,

      ajax: (dataTablesParameters: any, callback) => {


        const searchQueries = dataTablesParameters.columns.map(column => column.search.value); // Extract the search query values from each column

        // Exclude the "order" parameter from the request
        // delete dataTablesParameters.order;

        dataTablesParameters.pageSize = dataTablesParameters.length;
        dataTablesParameters.pageNumber = (dataTablesParameters.start / dataTablesParameters.length) + 1;
        dataTablesParameters.searchTerm = dataTablesParameters.search.value





        this.http
          .post<DataTableResponse>('http://localhost:3000/api/users/paginate', dataTablesParameters)
          .subscribe(response => {










            const usersArray = Object.values(response.data);

            this.users = usersArray;


            callback({
              recordsTotal: response.recordsTotal,// Total number of records on the server
              recordsFiltered: response.recordsTotal, // Total number of records after filtering
              data: response.data // Limited data for the current page
            });
          });

      },
      columns: [
        // Define your column configuration here

        { data: 'userName', orderable: true, className: 'custom-class' },
        { data: 'userEmail', orderable: true, width: '10%' },
        // { data: 'userPhone', orderable: true },
        {
          data: null, orderable: true, render: function (data, type, row) {
            // Combine userCountryCallingCode and userPhone fields to form the phone number
            const phoneNumber = `+${data.userCountryCallingCode}-${data.userPhone}`;
            return phoneNumber;
          }
        },
        { data: 'userCountry', orderable: false },
        {
          data: 'userProfile', orderable: false, render: function (data, type, row) {
            return `<img src="${getServerBaseUrl()}/img/users/${data}" alt="Image">`;
          }
        },

        {
          // Column for edit button
          data: null,
          orderable: false,
          render: function (data, type, row) {
            return '<button class="btn btn-dark edit-btn" data-id="' + data._id + '"><i class="mdi mdi-eye-outline text-primary"></i>Edit</button>';
          },
        },
        {
          // Column for delete button
          data: null,
          orderable: false,
          render: function (data, type, row) {
            return '<button class="btn btn-dark delete-btn" data-id="' + data._id + '"><i class="mdi mdi-close text-danger"></i>Remove</button>';
          },
        },
        {
          // Column for Assign button
          data: null,
          orderable: false,
          render: function (data, type, row) {
            return '<button class="btn btn-dark cards-btn" data-id="' + data._id + '"><i class=" mdi mdi-credit-card-multiple "></i>Cards</button>';
          },
        }


      ],

    };
  }



  @HostListener('click', ['$event.target']) //on edit button listerner
  async onEditButtonClick(target: HTMLElement) {  //async on edit button click event handler
    if (target.classList.contains('edit-btn')) {
      this.isEdit = true;

      const row = $(target).closest('tr');
      const rowData: any = (await this.dtElement.dtInstance).row(row).data();
      this.editId = rowData._id;

      const patchData = {
        userName: rowData.userName,
        userEmail: rowData.userEmail,
        userCountry: rowData.userCountry,
        userCountryCallingCode: rowData.userCountryCallingCode,
        userPhone: rowData.userPhone
      }
      console.log(patchData);

      this.addUserForm.patchValue(patchData)
      this.modalService.open(this.addUserModelRef);
    } else if (target.classList.contains('delete-btn')) {

      this.deleteId = target.getAttribute('data-id');
      console.log(this.deleteId);

      Swal.fire({
        icon: 'question',
        title: 'Confirm Close',
        text: 'Are you sure you want to Delete the User?',
        showCancelButton: true,
        confirmButtonText: 'Ok',
        cancelButtonText: 'Cancel',
      })
        .then((result) => {
          if (result.isConfirmed) {
            this.userService.deleteUser(this.deleteId).subscribe(async (result) => {
              if (!result.success) {
                console.log(result.errorMessage);

                let errors: any = Object.values(result.errorMessage)
                const showError = errors.map((error) => `<li>${error}</li>`).join("");

                Swal.fire({
                  icon: 'error',
                  title: 'Error',
                  html: `<ul style="text-align: left;">${showError}</ul>`,
                  showConfirmButton: false,
                  timer: 3000
                });
              } else {
                console.log(result.successMessage);
                this.handleDelete();

                Swal.fire({
                  icon: 'success',
                  title: 'Success',
                  text: 'You Deleted a User successfully!',
                  showConfirmButton: false,
                  timer: 2000
                });
              }
            });
          } else {
            console.log("dfnohin");
          }
        })
    } else if (target.classList.contains('cards-btn')) {
      this.addCardId = target.getAttribute('data-id');

      // const { value: action } = await Swal.fire({
      //   title: 'Manage Cards',
      //   input: 'select',
      //   inputOptions: {
      //     'add': 'Add Card',
      //     'delete': 'Delete Card',
      //     'setDefault': 'Set Default Card'
      //   },
      //   inputPlaceholder: 'Select an action',
      //   showCancelButton: true,
      //   inputValidator: (value) => {
      //     return value !== '' ? null : 'Please select an action';
      //   }
      // });


      // if (action === 'add') {
      //   Swal.fire({
      //     title: 'Add Card',
      //     icon: 'question',
      //     html: ` 
      //       <input type="text" id="cardNumber" placeholder="Card Number">
      //       <input type="text" id="expiry" placeholder="Expiry (MM/YY)">
      //       <input type="text" id="cvc" placeholder="CVC">
      //     `,
      //     confirmButtonText: 'Confirm',
      //     showCancelButton: true,
      //     focusConfirm: false,
      //     preConfirm: () => {
      //       return {
      //         cardNumber: document.getElementById('cardNumber')['value'],
      //         expiry: document.getElementById('expiry')['value'],
      //         cvc: document.getElementById('cvc')['value']
      //       };
      //     }
      //   }).then((result) => {
      //     if (result.isConfirmed) {

      //       this.addCardOnServer(result.value);
      //     }
      //   })





      // } else if (action === 'delete') {

      //   const deleteCardOptions = this.generateCardOptions();

      //   if (deleteCardOptions === '') {
      //     Swal.fire({
      //       title: 'No Cards to Delete',
      //       icon: 'warning'
      //     });
      //     return;
      //   }

      //   const { value: deleteCardId } = await Swal.fire({
      //     title: 'Delete Card',
      //     input: 'select',
      //     inputOptions: {
      //       '': 'Select a Card to Delete', // Placeholder option
      //       ...deleteCardOptions
      //     },
      //     showCancelButton: true,
      //     inputValidator: (value) => {
      //       return value !== '' ? null : 'Please select a card to delete';
      //     }
      //   });

      //   if (deleteCardId) {
      //     // Perform delete card action using deleteCardId
      //   }
      // } else if (action === 'setDefault') {
      //   const defaultCardOptions = this.generateCardOptions();
      //   if (defaultCardOptions === '') {
      //     Swal.fire({
      //       title: 'No Cards to Set as Default',
      //       icon: 'warning'
      //     });
      //     return;
      //   }

      //   const { value: defaultCardId } = await Swal.fire({
      //     title: 'Set Default Card',
      //     input: 'select',
      //     inputOptions: {
      //       '': 'Select a Card to Set as Default', // Placeholder option
      //       ...defaultCardOptions
      //     },
      //     showCancelButton: true,
      //     inputValidator: (value) => {
      //       return value !== '' ? null : 'Please select a card to set as default';
      //     }
      //   });

      //   if (defaultCardId) {
      //     // Perform set default card action using defaultCardId
      //   }
      // }
    }

  }
  ngAfterViewInit() {
    this.dtTrigger.next();

  }


  generateCardOptions() {
    // Generate the dropdown options based on available cards
    return ``;
  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  async handleDelete() {


    const table = this.dtElement.dtInstance;
    const deletedRow = (await table).row(this.deleteId);
    const indfo = (await table).page.info()
    console.log(indfo);

    // Remove the row from the DataTable
    deletedRow.remove();

    const start = (await table).page.info().start
    const end = (await table).page.info().end

    if (end - start === 1) {
      console.log("page going to empty page");
      const currentPage = (await table).page();

      if (currentPage > 0) {
        (await table).page(currentPage - 1).draw(false);
      } else {
        (await table).page('first').draw(false);
      }
    } else {
      (await table).draw(false);
    }
  }


  async addCardOnServer(cardDetails: any) {
    // Implement logic to send card details to your Node.js server
    // Use Angular's HttpClient to make the POST request
    // Example:
    // this.http.post('/api/cards/add', cardDetails).subscribe(response => {
    //   if (response.success) {
    //     Swal.fire('Success', 'Card added successfully!', 'success');
    //   } else {
    //     Swal.fire('Error', 'Card could not be added.', 'error');
    //   }
    // });
  }

  typeaheadData = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map(term => term.length < 1 ? []
        : this.users.filter(v => v.toLowerCase().indexOf(term.toLowerCase()) > -1).slice(0, 10))
    );


  /**
   * extra
   *   rerender(): void {
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
  
        dtInstance.destroy();
        this.dtTrigger.next();
      });
    }
   */


}

