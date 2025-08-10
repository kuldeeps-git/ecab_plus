import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, OnInit, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { getServerBaseUrl } from '../../../config';
import { DataTableResponse } from 'src/app/shared/interfaces/data-table-response';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { createVehicleSelectOption, findRowByUserId, highlightRow, isFileExtensionAllowed, isFileSizeAllowed } from 'src/app/shared/utils/functions';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { DataTableDirective } from 'angular-datatables';
import { UpperCasePipe } from '@angular/common';
import { CountryService } from 'src/app/shared/services/country.service';
import { DriverlistService } from './driverlist.service';
import { CityService } from '../../pricing/city/city.service';
import { VehicleTypeService } from '../../pricing/vehicle-type/vehicleType.service';


@Component({
  selector: 'ngx-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit, OnDestroy, AfterViewInit {


  @ViewChild(DataTableDirective, { static: false }) dtElement: DataTableDirective;
  @ViewChild('addDriverModel', { static: false }) addDriverModelRef: TemplateRef<any>;
  dataTable = $('drivers-listing').DataTable()

  driverColor: string = "#58d8a3"

  /***
   * @variable FormGroup
   */
  addDriverForm: FormGroup;

  driverNameControl: AbstractControl;
  driverEmailControl: AbstractControl;
  driverPhoneControl: AbstractControl;
  driverCountryControl: AbstractControl;
  driverCountryCallingCodeControl: AbstractControl;
  driverProfileControl: AbstractControl;
  driverCityControl: AbstractControl;


  selectedCountryId = 'india'
  isEdit: boolean = false

  editId: string;
  deleteId: string;

  countryArr: any = [];
  countryNames: string[] = [];
  cityArr: any = [];
  cityNames: string[] = [];

  @ViewChild('driverEmailInput') driverEmailInput!: ElementRef;
  @ViewChild('driverCountryInput') driverCountryInput!: ElementRef;
  @ViewChild('driverPhoneInput') driverPhoneInput!: ElementRef;

  vehicleArr: any = [];
  vehicleOptions: {};
  showForms: any;
  selectedFile: File | null = null;
  selectedFileName: string = '';
  fileExtensionNotAllowed: boolean = false;
  fileSizeNotAllowed: boolean = false;
  assignId: string;

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient,
    private modalService: NgbModal, private driverListService: DriverlistService,
    private router: Router,
    private route: ActivatedRoute,
    private pipeInstance: UpperCasePipe,
    private cityService: CityService,
    private countryService: CountryService,
    private vehicleTypeService: VehicleTypeService
  ) {
    this.addDriverForm = this.formBuilder.group({
      driverName: ['', [Validators.required, Validators.pattern('[A-Za-z]+')]],
      driverEmail: ['', [Validators.required, Validators.email]],
      driverPhone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      driverCountry: ['', Validators.required],
      driverCity: ['', Validators.required],
      driverCountryCallingCode: ['91', Validators.required],
      driverProfile: [null]
    });

    this.driverNameControl = this.addDriverForm.get('driverName');
    this.driverEmailControl = this.addDriverForm.get('driverEmail');
    this.driverPhoneControl = this.addDriverForm.get('driverPhone');
    this.driverCountryControl = this.addDriverForm.get('driverCountry');
    this.driverCityControl = this.addDriverForm.get('driverCity');
    this.driverCountryCallingCodeControl = this.addDriverForm.get('driverCountryCallingCode');
    this.driverProfileControl = this.addDriverForm.get('driverProfile');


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


  onCountryChange() {
    console.log("onCountryChange", this.selectedCountryId);

    this.selectedCountryId = this.addDriverForm.get('driverCountry').value;
    this.fetchDbCities(this.selectedCountryId);
  }

  closeModal() {
    Swal.fire({
      icon: 'question',
      title: 'Confirm Close',
      text: 'Are you sure you want to Close the form?',
      showCancelButton: true,
      confirmButtonText: 'Ok',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.modalService.dismissAll();
        this.resetForm();
      }
    });
  }

  resetForm() {
    this.addDriverForm.reset({
      driverName: '',
      driverEmail: '',
      driverCountry: '',
      driverCity: '',
      driverCountryCallingCode: '91',
      driverPhone: '',
      driverProfile: null
    });
  }

  onSubmit() {
    console.log(this.addDriverForm);


    if (this.addDriverForm.invalid) {
      this.addDriverForm.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    formData.append('driverName', this.driverNameControl.value);
    formData.append('driverEmail', this.driverEmailControl.value);
    formData.append('driverCountry', this.driverCountryControl.value);
    formData.append('driverCity', this.driverCityControl.value);
    formData.append('driverCountryCallingCode', this.driverCountryCallingCodeControl.value);
    formData.append('driverPhone', this.driverPhoneControl.value);
    // assignedServiceType?
    if (this.selectedFile) {
      formData.append('driverProfile', this.selectedFile);
    }
    console.log(formData);

    Swal.fire({
      icon: 'question',
      title: 'Confirm Close',
      text: 'Are you sure you want to Submit the form?',
      showCancelButton: true,
      confirmButtonText: 'Ok',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {

        //make api call
        if (this.isEdit) {
          this.driverListService.updateDriver(formData, this.editId).subscribe((result) => {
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
                text: 'You Updated a Driver successfully!',
                showConfirmButton: false,
                timer: 2000
              });
              this.modalService.dismissAll();
              this.selectedFile = null;
              this.resetForm();
            }


          })
        } else {
          this.driverListService.addDriver(formData).subscribe((result) => {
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
              this.resetForm();
              this.selectedFile = null;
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
  drivers: any[] = []; // Holds the data for the table
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();




  toggleRightSidebar() {
    document.querySelector('#form-add').classList.toggle('open');
  }


  openAddModal(mediumModalContent) {
    this.isEdit = false
    this.modalService.open(mediumModalContent);
  }

  fetchDbCountries() {
    this.countryService.getCountry().subscribe((response) => {
      this.countryArr = response;
    })
  }

  fetchDbCities(country_id: string) {
    console.log("changed country", country_id);


    this.cityService.getCountryCities(country_id).subscribe((response) => {
      console.log("result", response);
      if (response.success) {
        this.cityArr = response.successMessage;
        this.cityArr.forEach((city: any) => {
          city.cityName = city.cityName.toLowerCase()
        });

      } else {
        this.cityArr = ["NO CItis Found"]
      }


    })

  }

  ngOnInit() {
    this.fetchDbVehicles()
    console.log(this.addDriverForm);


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

        this.driverListService.getDrivers(dataTablesParameters).subscribe((response) => {
          console.log(response);
          const driversArray = Object.values(response.data);
          this.drivers = driversArray;
          callback({
            recordsTotal: response.recordsTotal,// Total number of records on the server
            recordsFiltered: response.recordsTotal, // Total number of records after filtering
            data: response.data // Limited data for the current page
          });

        })

      },
      columns: [
        // Define your column configuration here

        { data: 'driverName', orderable: true, className: 'custom-class' },
        { data: 'driverEmail', orderable: true, width: '10%' },
        // { data: 'driverPhone', orderable: true },
        {
          data: null, orderable: true, render: function (data, type, row) {
            // Combine driverCountryCallingCode and driverPhone fields to form the phone number
            const phoneNumber = `+${data.driverCountryCallingCode}-${data.driverPhone}`;
            return phoneNumber;
          }
        },
        { data: 'driverCountry.countryName', orderable: false },

        { data: 'driverCity.cityName', orderable: false },
        // {
        //   data: 'driverStatus', // Assuming 'driverStatus' is the property holding the status value
        //   orderable: false,
        //   render: function (data, type, row) {
        //     const statusClass = data === 'Approved' ? 'text-success' : 'text-danger';
        //     const statusIcon = data === 'Approved' ? 'mdi mdi-check-circle' : 'mdi mdi-close-circle';

        //     return `<span class="${statusClass}"><i class="${statusIcon}"></i> ${data}</span>`;
        //   }
        // },
        {
          data: 'driverStatus', // Assuming 'driverStatus' is the property holding the status value
          orderable: false,
          render: function (data, type, row) {
            const isChecked = data === 'Approved' ? 'checked' : '';
            const statusClass = data === 'Approved' ? 'form-check-success' : 'form-check-danger';

            return `<div class="form-check ${statusClass}">
                      <label class="form-check-label">
                        <input type="radio" class="form-check-input" name="statusRadio" ${isChecked}>
                        ${data}
                        <i class="input-helper"></i>
                      </label>
                    </div>`;
          }
        },
        {
          data: 'assignedServiceType.vehicleType', // Assuming 'assignedService' is the property holding the data value
          orderable: false,
          width: '10%',
          render: function (data, type, row) {
            if (!data) data = "None"
            return `<label class="badge badge-outline-info">${data}</label> `;
          }
        },
        {
          data: 'driverProfile', orderable: false, render: function (data, type, row) {
            return `<img src="${getServerBaseUrl()}/img/drivers/${data}" alt="Image">`;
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
            return '<button class="btn btn-dark assign-btn" data-id="' + data._id + '"><i class="mdi mdi-car-connected text-info"></i>Assign</button>';
          },
        }
      ],

    };
  }


  fetchDbVehicles() {
    this.vehicleTypeService.getVehicle().subscribe((response) => {
      this.vehicleArr = response
      this.vehicleOptions = createVehicleSelectOption(this.vehicleArr)
      console.log(this.vehicleOptions);

    })
  }




  @HostListener('click', ['$event.target']) //on edit button listerner
  async onEditButtonClick(target: HTMLElement) {  //async on edit button click event handler
    if (target.classList.contains('edit-btn')) {
      this.isEdit = true;
      const row = $(target).closest('tr');
      const rowData: any = (await this.dtElement.dtInstance).row(row).data();
      this.editId = rowData._id;
      console.log(rowData.driverCountry._id);
      console.log(this.addDriverForm.value);
      this.driverCountryControl.setValue(rowData.driverCountry._id)
      // this.selectedCountryId = await rowData.driverCountry._id
      this.onCountryChange() ///call must because the cities came after country change event
      const patchData = {
        driverName: rowData.driverName,
        driverEmail: rowData.driverEmail,
        driverCountry: rowData.driverCountry._id,
        driverCity: rowData.driverCity._id,
        driverCountryCallingCode: rowData.driverCountryCallingCode,
        driverPhone: rowData.driverPhone
      }
      this.addDriverForm.patchValue(patchData)
      this.modalService.open(this.addDriverModelRef);
    } else if (target.classList.contains('delete-btn')) {

      this.deleteId = target.getAttribute('data-id');
      console.log(this.deleteId);

      Swal.fire({
        icon: 'question',
        title: 'Confirm Close',
        text: 'Are you sure you want to Delete the Driver?',
        showCancelButton: true,
        confirmButtonText: 'Ok',
        cancelButtonText: 'Cancel',
      })
        .then((result) => {
          if (result.isConfirmed) {
            this.driverListService.deleteDriver(this.deleteId).subscribe(async (result) => {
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
                  text: 'You Deleted a Driver successfully!',
                  showConfirmButton: false,
                  timer: 2000
                });
              }
            });
          } else {
            console.log("dfnohin");
          }
        })
    } else if (target.classList.contains('assign-btn')) {
      this.assignId = target.getAttribute('data-id');


      console.log(this.vehicleOptions);

      Swal.fire({
        title: 'Assign Vehicle Type',
        input: 'select',
        inputOptions: {
          None: 'None', // Add the "None" option
          ...this.vehicleOptions // Add the existing vehicle options
        },
        inputPlaceholder: 'Select Vehicle Type',
        showCancelButton: true,
        inputValidator: (value) => {
          return new Promise((resolve) => {
            if (value === undefined || value === null || value.trim() === "") {
              resolve("Please select a vehicle type Or None");
            } else {
              resolve(null);
            }
          });
        }
      }).then((result) => {
        console.log(result);

        if (result.isConfirmed) {
          this.driverListService.updateDriver({ assignId: result.value }, this.assignId).subscribe((result) => {
            if (!result.successs) {
              console.log(result);
            } else {
              const assignedVehicle = result.successMessage
            }
          })

        }
      })

    }



  }


  checkUniqueVehicle(vehicle: string) {
    if (this.vehicleArr.find((x: any) => x.vehicleType === vehicle)) {
      return false;
    } else {
      return true;
    }
  }



  ngAfterViewInit() {
    this.dtTrigger.next();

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


  typeaheadData = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map(term => term.length < 1 ? []
        : this.drivers.filter(v => v.toLowerCase().indexOf(term.toLowerCase()) > -1).slice(0, 10))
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



