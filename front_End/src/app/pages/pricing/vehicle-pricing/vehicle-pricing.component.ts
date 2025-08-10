import { Component, ElementRef, HostListener, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';
import { getServerBaseUrl } from '../../../config';
import { DataTableResponse } from 'src/app/shared/interfaces/data-table-response';
import { VehiclePricingService } from './vehiclePricing.service';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { DriverlistService } from '../../drivers/list/driverlist.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CityService } from '../city/city.service';
import { UpperCasePipe } from '@angular/common';
import { CountryService } from 'src/app/shared/services/country.service';
import { DataTableDirective } from 'angular-datatables';
import Swal from 'sweetalert2';
import { VehicleTypeService } from '../vehicle-type/vehicleType.service';
import { VehiclePricingData } from './vehiclePricingData';

@Component({
  selector: 'ngx-vehicle-pricing',
  templateUrl: './vehicle-pricing.component.html',
  styleUrls: ['./vehicle-pricing.component.scss']
})
export class VehiclePricingComponent implements OnInit {
  calculateServiceFee() {
    const distanceAfterBase = this.totalDistance - this.basePriceDistance;
    this.serviceFee = this.basePrice + this.totalTime * this.unitTimePrice + Math.max(distanceAfterBase * this.unitDistancePrice, 0);
    this.serviceFee = Math.max(this.serviceFee, this.minFare);
  }

  /***
   * @variable FormGroup
  */
  minFare: number = 25;
  basePriceDistance: number = 1;
  basePrice: number = 20;
  unitDistancePrice: number = 10;
  unitTimePrice: number = 1;
  driverProfit: number = 10;
  totalDistance: number = 0.9;
  totalTime: number = 6;
  serviceFee: number
  maxSpace: number = 4

  // tooltipSliderConfig = {
  //   connect: true,
  //   tooltips: true,
  //   range: {
  //     min: 0,
  //     max: 100
  //   },
  //   pips: {
  //     mode: 'range',
  //     density: 5
  //   }
  // };

  driverProfitSliderCgnfig = {
    start: [10],   // Set the default value
    connect: 'lower',
    tooltips: [true],
    range: { min: 0, max: 100 }, // Adjust min and max values as needed
    format: {           // Tooltip formatting
      to: value => parseFloat(value).toFixed(2) + ' %', // Format to two decimal places
      from: value => parseFloat(value.replace(' %', '')), // Parse the tooltip value
    },
  };

  maxSpaceSliderConfig = {
    start: [4],   // Set the default value
    connect: 'lower',
    tooltips: [true],
    range: { min: 0, max: 10 }, // Adjust min and max values as needed
    format: {           // Tooltip formatting
      to: value => parseInt(value).toFixed(2) + 'Person', // Format to two decimal places
      from: value => parseInt(value.replace(' %', '')), // Parse the tooltip value
    },
  };

  basePriceDistanceArr: any = [];
  addPricingForm: FormGroup;

  pricingVehicleControl: AbstractControl;
  pricingCityControl: AbstractControl;
  pricingCountryControl: AbstractControl;
  minFareControl: AbstractControl;
  basePriceControl: AbstractControl;
  basePriceDistanceControl: AbstractControl;
  unitDistancePriceControl: AbstractControl;
  unitTimePriceControl: AbstractControl;
  driverProfitControl: AbstractControl;
  serviceFeeControl: AbstractControl;
  maxSpaceControl: AbstractControl;



  totalDistanceControl: AbstractControl;
  totalTimeControl: AbstractControl;

  selectedCountryId: string;
  editCountryId: string;

  editVehicleTypeId: string;
  editCityId: string;


  isEdit: boolean = false

  editId: string;
  deleteId: string;

  countryArr: any = [];
  countryNames: string[] = [];

  cityArr: any = [];
  cityNames: string[] = [];

  vehicleArr: any = [];
  vehicleOptions: {};

  showForms: any;

  selectedFile: File | null = null;
  selectedFileName: string = '';
  fileExtensionNotAllowed: boolean = false;
  fileSizeNotAllowed: boolean = false;

  assignId: string;
  dataTable = $('drivers-listing').DataTable()


  /**
 * @variable Table
 */

  pricingArr: any[] = []; // Holds the data for the table
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();

  @ViewChild(DataTableDirective, { static: false }) dtElement: DataTableDirective;
  @ViewChild('addPricingModel', { static: false }) addPricingModelRef: TemplateRef<any>;

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient,
    private modalService: NgbModal,
    private router: Router,
    private route: ActivatedRoute,
    private pipeInstance: UpperCasePipe,
    private cityService: CityService,
    private countryService: CountryService,
    private vehiclePricingService: VehiclePricingService,
    private vehicleTypeService: VehicleTypeService
  ) {
    this.addPricingForm = this.formBuilder.group({
      pricingCountry: ['', Validators.required],
      pricingCity: ['', Validators.required],
      pricingVehicle: ['', Validators.required],
      minFare: ['', [Validators.required]],
      basePrice: ['50', [Validators.required]],
      basePriceDistance: ['5', [Validators.required]],
      unitDistancePrice: ['10', [Validators.required]],
      unitTimePrice: ['5', [Validators.required]],
      driverProfit: ['10', [Validators.required]],
      maxSpace: ['4', Validators.required]

    });

    this.pricingCountryControl = this.addPricingForm.get('pricingCountry');
    this.pricingCityControl = this.addPricingForm.get('pricingCity');
    this.pricingVehicleControl = this.addPricingForm.get('pricingVehicle');
    this.minFareControl = this.addPricingForm.get('minFare');
    this.basePriceControl = this.addPricingForm.get('basePrice');
    this.basePriceDistanceControl = this.addPricingForm.get('basePriceDistance');
    this.unitDistancePriceControl = this.addPricingForm.get('unitDistancePrice');
    this.unitTimePriceControl = this.addPricingForm.get('unitTimePrice');
    this.driverProfitControl = this.addPricingForm.get('driverProfit');
    this.maxSpaceControl = this.addPricingForm.get('maxSpace');


  }

  /**
   * 
   * @param event filevalidation
   */

  handleSliderChange(event: any) {
    console.log(event); // Check the event object in the console
    // Rest of your code
  }



  onCountryChange() {
    this.selectedCountryId = this.pricingCountryControl.value
    console.log("onCountryChange", this.selectedCountryId);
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
    this.addPricingForm.reset({
      pricingCountry: '',
      pricingCity: '',
      pricingVehicle: '',
      minFare: '',
      basePrice: '50',
      basePriceDistance: '5',
      unitDistancePrice: '10',
      unitTimePrice: '5',
      driverProfit: '10',
      maxSpace: '4'
    });
  }
  


  onSubmit() {

    this.driverProfitControl.setValue(this.driverProfit)
    this.maxSpaceControl.setValue(this.maxSpace)

    console.log(this.addPricingForm);

    if (this.addPricingForm.invalid) {
      this.addPricingForm.markAllAsTouched();
      return;
    }
    console.log("this.pricingCountryControl.value", this.pricingCountryControl.value);
    console.log("this.editCountryId ", this.editCountryId);
    console.log(this.isEdit ? this.selectedCountryId : this.pricingCountryControl.value);


    const pricingData: VehiclePricingData = {
      countryId: this.isEdit ? this.editCountryId : this.pricingCountryControl.value,
      cityId: this.isEdit ? this.editCityId : this.pricingCityControl.value,
      vehicleTypeId: this.isEdit ? this.editVehicleTypeId : this.pricingVehicleControl.value,
      minFare: +this.minFareControl.value,
      basePrice: +this.basePriceControl.value,
      basePriceDistance: +this.basePriceDistanceControl.value,
      unitDistancePrice: +this.unitDistancePriceControl.value,
      unitTimePrice: +this.unitTimePriceControl.value,
      maxSpace: +this.maxSpaceControl.value,
      driverProfitPercentage: +this.driverProfitControl.value
    };


    console.log("pricingData", pricingData);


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
          this.vehiclePricingService.updateVehiclePricing(pricingData, this.editId).subscribe((result) => {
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
              const updatedPricingID = result.successMessage._id
              const updatedPricingPage = result.successMessage.pageOnUserIs
              this.getPageDraw(updatedPricingPage - 1)
              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'You Updated a Pricing successfully!',
                showConfirmButton: false,
                timer: 2000
              });
              this.modalService.dismissAll();
              this.selectedFile = null;
              this.resetForm();
            }


          })
        } else {
          this.vehiclePricingService.addVehiclePricing(pricingData).subscribe((result) => {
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
              const addedPricingID = result.successMessage._id
              const addedPricingPage = result.successMessage.pageOnUserIs
              this.getPageDraw(addedPricingPage - 1)
              Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'You Saved a Pricing successfully!',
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




  openAddModal(mediumModalContent) {


    this.isEdit = false
    const modalOptions: NgbModalOptions = {
      backdrop: 'static',  // Prevent closing on outside click
      keyboard: false,
      windowClass: 'custom-modal-class',
      size: 'lg'
    };
    this.modalService.open(mediumModalContent, modalOptions);
  }

  fetchDbCountries() {
    this.countryService.getCountry().subscribe((response) => {
      this.countryArr = response;
    })
  }

  // fetchDbVehicles() {
  //   this.vehicleTypeService.getVehicle().subscribe((response) => { });
  // }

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

  vehicelPricingList: any[] = []; // Holds the data for the table



  toggleRightSidebar() {
    document.querySelector('#form-add').classList.toggle('open');
  }

  ngOnInit() {

    this.calculateServiceFee()
    this.fetchDbCountries()
    this.fetchDbVehicles()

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


        this.vehiclePricingService.getVehiclePricings(dataTablesParameters).subscribe((response) => {
          console.log(response);

          const PricingArray = Object.values(response.data);
          this.pricingArr = PricingArray;
          callback({
            recordsTotal: response.recordsTotal,// Total number of records on the server
            recordsFiltered: response.recordsTotal, // Total number of records after filtering
            data: response.data // Limited data for the current page
          });
        })

      },

      columns: [
        // Define your column configuration here


        {
          data: 'countryId.countryName',
          orderable: true,
          render: function (data, type, row) {
            return data.toUpperCase();
          }
        },
        {
          data: 'cityId.cityName',
          orderable: true,
          render: function (data, type, row) {
            const cityName = data.split(', ')[0].toUpperCase();
            return cityName;
          }
        },
        {
          data: 'vehicleTypeId.vehicleType',
          orderable: true,
          render: function (data, type, row) {
            return data.toUpperCase();
          }
        },
        {
          data: 'minFare',
          orderable: false,

          render: function (data, type, row) {
            return '₹' + data;
          }
        },
        {
          data: 'basePrice',
          orderable: false,
          render: function (data, type, row) {
            return '₹' + data;
          }
        },
        {
          data: 'basePriceDistance',
          orderable: false,
          render: function (data, type, row) {
            return data + ' km';
          }
        },
        {
          data: 'unitDistancePrice',
          orderable: false,
          render: function (data, type, row) {
            return '₹' + data;
          }
        },

        {
          data: 'unitTimePrice',
          orderable: false, render: function (data, type, row) {
            return '₹' + data;
          }
        },
        {
          data: 'driverProfitPercentage',
          orderable: false,
          render: function (data, type, row) {
            return data + '%';

          }
        },
        {
          data: 'maxSpace', orderable: false, render: function (data, type, row) {
            return data + "-" + 'Person';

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
        }


      ]
    };
  }


  fetchDbVehicles() {
    this.vehicleTypeService.getVehicle().subscribe((response) => {
      this.vehicleArr = response
    })
  }

  @HostListener('click', ['$event.target']) //on edit button listerner
  async onEditButtonClick(target: HTMLElement) {  //async on edit button click event handler
    if (target.classList.contains('edit-btn')) {
      this.isEdit = true;
      const row = $(target).closest('tr');
      const rowData: any = (await this.dtElement.dtInstance).row(row).data();
      this.editId = rowData._id;
      console.log(rowData);
      console.log(this.addPricingForm.value);
      this.pricingCountryControl.setValue(rowData.countryId._id)
      this.editCountryId = await rowData.countryId._id
      this.editCityId = rowData.cityId._id
      this.editVehicleTypeId = rowData.vehicleTypeId._id
      this.onCountryChange() ///call must because the cities came after country change event
      const patchData = {
        pricingVehicle: rowData.vehicleTypeId._id,
        pricingCity: rowData.cityId._id,
        pricingCountry: rowData.countryId._id,
        minFare: rowData.minFare,
        basePrice: rowData.basePrice,
        basePriceDistance: rowData.basePriceDistance,
        unitDistancePrice: rowData.unitDistancePrice,
        unitTimePrice: rowData.unitTimePrice,
        driverProfit: rowData.driverProfit,
        maxSpace: rowData.maxSpace
      };


      this.addPricingForm.patchValue(patchData)
      this.modalService.open(this.addPricingModelRef);
    } else if (target.classList.contains('delete-btn')) {
      this.deleteId = target.getAttribute('data-id');
      console.log(this.deleteId);
      Swal.fire({
        icon: 'question',
        title: 'Confirm Close',
        text: 'Are you sure you want to Delete the Pricing?',
        showCancelButton: true,
        confirmButtonText: 'Ok',
        cancelButtonText: 'Cancel',
      })
        .then((result) => {
          if (result.isConfirmed) {
            this.vehiclePricingService.deleteVehiclePricing(this.deleteId).subscribe(async (result) => {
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
                  text: 'You Deleted a Pricing successfully!',
                  showConfirmButton: false,
                  timer: 2000
                });
              }
            });
          } else {
            console.log("dfnohin");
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

}

interface PricingInput {
  totalDistance: number;   // Total distance traveled in kilometers or miles
  totalTime: number;       // Total time spent in the vehicle during the ride (in minutes)
}














