import { HttpClient } from '@angular/common/http';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, HostListener, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Subject, Subscription } from 'rxjs';
import { DataTableResponse } from 'src/app/shared/interfaces/data-table-response';
import { PositionUpdate } from 'src/app/shared/services/PositionUpdate';
import { CountryService } from 'src/app/shared/services/country.service';
import { GoogleMapService } from 'src/app/shared/services/google-map.service';
import Swal from 'sweetalert2';
import { CityData } from './cityData';
import { CityService } from './city.service';
import { ZoneUpdate } from './../../../shared/services/ZoneUpdate';
import { DomSanitizer } from '@angular/platform-browser';
import { SvgPolygonDirective } from 'src/app/shared/directives/svg-polygon.directive';
import { Polygon } from '@agm/core';
import { NgbDropdown, NgbDropdownConfig, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';
import { distinctUntilChanged } from 'rxjs/operators';


/** @internal */
@Component({
  selector: 'ngx-city',
  templateUrl: './city.component.html',
  styleUrls: ['./city.component.scss']
})


/**
 * @class cityComponent
 */

export class CityComponent implements OnInit, OnDestroy {

  /**
   * @variables 
   */


  /**
  * @type {boolean}
  */

  isCountrySelected: boolean = false;
  isSearchLocFocused: boolean = false;
  isLoading: boolean = true;
  isEdit: boolean = false
  isPolygonEdited: boolean = false
  isLocationCovered: boolean = false;


  /**
   * @type {string}
   */

  searchValue: string;

  newPos: any
  editId: any
  searchForm: FormGroup
  countryControl: AbstractControl
  searchControl: AbstractControl
  zoom: number = 8;
  currentLocaionCoordinates: any = { lat: '', lng: '' }
  coordinates = { lat: 28.7041, lng: 77.1025 }
  mapApi: any = google.maps.Map;
  markersArr: any = [];
  searchMarker: any = google.maps.Marker
  drawingManager: google.maps.drawing.DrawingManager | null = null
  zonePolygon: google.maps.Polygon | null = null;
  oldPolygon: google.maps.Polygon | null = null;
  zonePolygonCoords: google.maps.LatLng[]
  serviceAreaCoords: number[][]
  oldserviceAreaCoords: number[][]
  geoJsonData: any;
  onMapPolygons: google.maps.Polygon[] = [];
  tempOnZonePoygonArr: google.maps.Polygon[] = [];
  //aut0completes
  searchAutoCmplt: any = google.maps.places.Autocomplete;
  searchPosition: any;
  // searchPosition: google.maps.LatLng = null
  cityList: any[] = []; // Holds the data for the table
  selectedCountry: any;
  tempSelectedCountry: any
  countryArr: any[] = []; // Holds the data for the country list




  //booleans 

  dtOptions: DataTables.Settings = {};

  dtTrigger: Subject<any> = new Subject<any>();

  /**
   * @Subscription
   */

  private changePositionSubscription: Subscription;
  private polygonSubscription: Subscription;
  /**
   * @elements
   */

  @ViewChild('mapContainer', { static: false }) gmapEl: ElementRef<HTMLInputElement>;   // access to the DOM element created with ViewChild
  @ViewChild('searchInEl', { static: false }) searchInEl: ElementRef<HTMLInputElement>;     // access to the DOM element created with ViewChild

  servicesArr: any[] = [];



  /** 
   * @icons
   * @description  Toaster icons
   */

  polygonInfoIcon: string = "mdi mdi-shape-polygon-plus"

  constructor
    (
      private http: HttpClient,
      private formBuilder: FormBuilder,
      private googleMapService: GoogleMapService,
      private changeDetectorRef: ChangeDetectorRef,
      private toastr: ToastrService,
      private countryService: CountryService,
      private cityService: CityService,
      private sanitizer: DomSanitizer,
      private renderer: Renderer2,
    ) {

    //forms
    this.searchForm = this.formBuilder.group({
      country: [null, Validators.required],
      searchLoc: ['', Validators.required],
    });
    this.searchControl = this.searchForm.get('searchLoc');
    this.countryControl = this.searchForm.get('country');



    //subscritions for positioning and
    this.changePositionSubscription = this.googleMapService.getUpdatedPosition().subscribe(
      async (positionUpdate: PositionUpdate) => {
        if (positionUpdate === null) {
          this.showDangerToast('Please select a location from the suggestions.', this.searchInEl)
        }
        else {


          this.searchPosition = positionUpdate.position;


          this.searchValue = this.searchValue = this.searchInEl.nativeElement.value
          this.mapApi.setCenter(this.searchPosition);
          this.mapApi.setZoom(this.zoom)
          this.searchMarker.setPosition(this.searchPosition)
          this.searchMarker.setAnimation(google.maps.Animation.BOUNCE);
          this.drawingManager.setMap(this.mapApi) //set poly o map  

          // if (this.polygonSubscription) {
          //   this.polygonSubscription.unsubscribe();
          // }

          this.googleMapService.getPolygonCoordEvent(this.mapApi, this.searchPosition, this.drawingManager);

        }
      }
      ,
      (error: any) => {
        this.showDangerToast(error, this.searchInEl)

      }
    )


    /**
     * @description Take The subscritions for Zone and  add them to the zonePolygon and check for the zone is coverd by the pin location
     * @Subscription taken the subscription on new polygon is drawn to the map 
     * @
     */

    this.googleMapService.getUpdatedZone().subscribe((ZoneUpdate: ZoneUpdate) => {
      if (ZoneUpdate === null) {
        this.showDangerToast('Zone Must Conatain City Pin Location.', this.searchInEl)
      } else {
        this.zonePolygon = ZoneUpdate.zonePolygon
        this.zonePolygonCoords = ZoneUpdate.zoneCoords
      }
    });

  }


  showDangerToast(error: string, inputEl: ElementRef) {
    const toast = this.toastr.error('<i class="mdi mdi-map-marker-off"></i> ERROR', error, {
      progressBar: true,
      closeButton: true,
      positionClass: 'toast-top-center',
      enableHtml: true,
    })

    toast.onHidden.subscribe(() => {
      // Focus on the input field when the toast is clicked
      const inputElement = inputEl.nativeElement
      if (inputElement) {
        inputElement.focus();
      }
    })
  }

  showInfoToast(info: string, errorIcon: string) {
    this.toastr.info(`<i class="mdi mdi-shape-polygon-plus" style:font-size: 50px;></i> Info`, info, {
      progressBar: true,
      closeButton: true,
      positionClass: 'toast-top-center',
      enableHtml: true,
    })
  }

  formatPolygonGeoJson(zoneCoords: google.maps.LatLng[]): number[][] {
    const polygonJSON = JSON.stringify(zoneCoords);
    const coordinatesArray: google.maps.LatLng[] = JSON.parse(polygonJSON);
    const coordinatesArr: number[][] = coordinatesArray.map((coordinate: any) => [coordinate.lng, coordinate.lat]);
    // Check if the polygon is closed (first point matches last point)
    if (coordinatesArr.length > 2) {
      const firstPoint = coordinatesArr[0];
      const lastPoint = coordinatesArr[coordinatesArr.length - 1];

      if (firstPoint[0] !== lastPoint[0] || firstPoint[1] !== lastPoint[1]) {
        // Add the first point as the last point to close the loop
        coordinatesArr.push(firstPoint);
      }
    }

    return coordinatesArr;
  }


  async resetValues() {

    this.searchValue = null;
    this.zonePolygon.setMap(null);
    this.zonePolygon = null;
    this.drawingManager.setMap(null) //set poly o map  
    this.searchForm.reset()
    this.searchInEl.nativeElement.value = ""
    this.serviceAreaCoords = [];
    this.searchAutoCmplt = null
    this.tempSelectedCountry = this.selectedCountry
    this.selectedCountry = null
  }


  addCity() {




    if (this.searchForm.invalid) {
      // this.isCountrySelected = false;
      this.isSearchLocFocused = true;
      this.searchForm.markAllAsTouched();
    } else {

      if (!(this.zonePolygon && this.zonePolygon instanceof google.maps.Polygon)) {
        this.showInfoToast("Please Draw Zone Polygon First", this.polygonInfoIcon)
      } else {


        this.searchValue = this.searchInEl.nativeElement.value
        this.serviceAreaCoords = this.formatPolygonGeoJson(this.zonePolygonCoords)
        // const serviceAreaCoords = this.formatPolygonGeoJson(this.zonePolygonCoords)
        const countryName = this.selectedCountry._id;
        const cityName = this.searchValue.toLowerCase()
        const serviceArea = {
          type: 'Polygon',
          coordinates: [this.serviceAreaCoords],
        };


        //sending data to backend 
        const cityData: CityData = {
          countryName: countryName,
          cityName: cityName,
          serviceArea: serviceArea,
        }




        //call add citydata service
        this.cityService.addCityService(cityData).subscribe((result) => {
          if (!result.success) {
            let errors: any = Object.values(result.errorMessage)
            const showError = errors.map((error) => `<li>${error}</li>`).join("");


            Swal.fire({
              icon: 'error',
              title: 'Error',
              html: `<ul style="text-align: left;">${showError}</ul>`,
              showConfirmButton: false,
              timer: 4000
            });
            this.resetValues()
          } else {
            Swal.fire({
              icon: 'success',
              title: 'Success',
              text: 'You Saved a City successfully!',
              showConfirmButton: false,
              timer: 2000
            });
            this.resetValues()
            this.onCountrySelect(this.tempSelectedCountry)
            // this.fetchZoneByCountry()
          }

        })
      }
    }



  }
  editToAddTransfer() {
    this.isEdit = false


    this.tempSelectedCountry = this.selectedCountry
    this.selectedCountry = null;
    this.isCountrySelected = false;

    this.searchInEl.nativeElement.value = null
    this.searchForm.reset()
    this.searchControl.enable();
    this.searchControl.setValidators(Validators.required);
    this.searchControl.markAsUntouched
    this.searchControl.updateValueAndValidity();

    this.countryControl.enable();
    this.countryControl.markAsUntouched
    this.countryControl.setValidators(Validators.required);
    this.countryControl.updateValueAndValidity();
    this.zonePolygon = null;

    if (this.onMapPolygons.length > 0) {
      this.onMapPolygons = this.googleMapService.removePolygonsFromMap(this.mapApi, this.onMapPolygons);
    }
    Swal.fire({
      title: "Fetching Current Location",
      text: "Fetching Location",
      timer: 1000,
      onOpen: function () {
        Swal.showLoading();
      }
    }).then(() => {
      this.searchPosition = this.currentLocaionCoordinates; //find city coords for marker location
      this.mapApi.setCenter(this.searchPosition); //set marker location center 
      this.searchMarker.setPosition(this.searchPosition) //setMark
      this.searchMarker.setAnimation(google.maps.Animation.DROP); //setAniman=tion
    });
  }

  editCity() {

    if (!(this.zonePolygon && this.zonePolygon instanceof google.maps.Polygon)) {
      this.showInfoToast("Please Select Zone Polygon First", this.polygonInfoIcon)
    }

    if (this.serviceAreaCoords) {
      this.isPolygonEdited = true;
      this.tempSelectedCountry = this.selectedCountry
      const isLocationCovered = this.googleMapService.checkZoneInOrOut(this.mapApi, this.searchPosition, this.zonePolygon)
      if (isLocationCovered) {

        const countryName = this.selectedCountry._id;
        const cityName = this.searchValue.toLowerCase()
        const serviceArea = {
          type: 'Polygon',
          coordinates: [this.serviceAreaCoords],
        };

        //sending data to backend 
        const cityData: CityData = {
          countryName: countryName,
          cityName: cityName,
          serviceArea: serviceArea,
        }

        console.log(JSON.stringify(cityData));

        /**
         * @api cityData updateState
         */


        this.cityService.editCityService(cityData, this.editId).subscribe((result) => {


          if (!result.success) {
            let errors: any = Object.values(result.errorMessage)
            const showError = errors.map((error) => `<li>${error}</li>`).join("");

            Swal.fire({
              icon: 'error',
              title: 'Error',
              html: `<ul style="text-align: left;">${showError}</ul>`,
              showConfirmButton: true,
              showCancelButton: true,
              confirmButtonText: 'Try Again',
              cancelButtonText: 'Exit',
            })
              .then((result) => {
                if (result.isConfirmed) {

                } else {
                  this.editToAddTransfer() // execute when "exit" is clicked.
                }
              });

            // this.resetValues()
          } else {
            Swal.fire({
              icon: 'success',
              title: 'Success',
              text: 'You Updated a Zone successfully!',
              showConfirmButton: false,
              timer: 2000
            });
            setTimeout(() => {
              this.editToAddTransfer()

            }, 2500);
            // this.resetValues()

          }

        })
      } else {

        this.showDangerToast('Zone Must Conatain City Pin Location.', this.searchInEl)
      }

    } else {
      Swal.fire({
        iconHtml: '<i class=" mdi mdi-exit-to-app "></i>',
        title: 'Error',
        text: "You Have Done Nothing Continue Or Exit ?",
        showCancelButton: true,
        confirmButtonText: 'Yes, continue!',
        cancelButtonText: 'EXIT!',
        reverseButtons: true,
        focusConfirm: false,
        focusCancel: false,
        showLoaderOnConfirm: true,
        allowOutsideClick: false,
      }).then((result) => {
        if (result.isDismissed) {

          this.editToAddTransfer()


          Swal.fire({
            title: "Fetching Current Location",
            text: "Fetching Location",
            timer: 1000,
            onOpen: function () {
              Swal.showLoading()
            }
          }).then(() => {
            this.searchPosition = this.currentLocaionCoordinates; //find city coords for marker location
            this.mapApi.setCenter(this.searchPosition); //set marker location center 
            this.searchMarker.setPosition(this.searchPosition) //setMark
            this.searchMarker.setAnimation(google.maps.Animation.DROP); //setAniman=tion
          });





        } else {

        }
      });

    }







  }



  fetchDbCountries() {
    this.countryService.getCountry()
      .subscribe(
        (countries) => {

          this.countryArr = countries

        },
        error => {

        }
      );


  }

  checkCountrySelected() {
    this.isSearchLocFocused = true; //do search on focus mode and check for country selection
  }

  async onCountrySelect(country: any) {
    this.searchInEl.nativeElement.value = ""

    this.selectedCountry = country;

    if (this.searchAutoCmplt) {
      this.searchAutoCmplt = null
    }
    if (this.onMapPolygons.length > 0) {
      this.onMapPolygons = this.googleMapService.removePolygonsFromMap(this.mapApi, this.onMapPolygons);

    }
    await this.fetchZoneByCountry()

    this.isCountrySelected = true;

    this.searchForm.get('country')?.setValue(country);
    const countryCode = this.selectedCountry.countryCode
    this.googleMapService.initAutoCmpltgetPos(this.searchAutoCmplt, this.mapApi, this.searchInEl, countryCode); //autocomplete initalization
  }


  async fetchZoneByCountry() {
    try {
      const result = await this.cityService.getCountryCities(this.selectedCountry._id)
        .toPromise();
      if (result.success) {
        this.geoJsonData = result.successMessage;
        this.onMapPolygons = this.googleMapService.drawPolygonsOnMap(this.mapApi, this.geoJsonData);

      } else {
        throw new Error(result.errorMessage);
      }
    } catch (error) { }
  }

  ngOnInit() {






    this.fetchDbCountries()

    setTimeout(() => {


      this.mapApi = this.googleMapService.mapInitializer(this.gmapEl, this.coordinates, this.zoom) //first initialize map api
      this.searchMarker = this.googleMapService.createMarker(this.coordinates, this.mapApi);

      this.drawingManager = this.googleMapService.getDrawingManagerPolygon(); //polyoptions



    }, 0);


    const getLocation = () => {
      this.isLoading = true;
      this.googleMapService.getCurrentLocation().then(
        async (coordinates) => {

          this.currentLocaionCoordinates = coordinates;

          this.searchPosition = coordinates


          this.isLoading = false;
          this.mapApi.setCenter(this.currentLocaionCoordinates);
          this.searchMarker.setPosition(this.currentLocaionCoordinates);
          this.searchMarker.setAnimation(google.maps.Animation.DROP);

        }
      ).catch(
        (error) => {
          this.isLoading = false;
          console.error('Error getting current location:', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: error,
            showCancelButton: true,
            confirmButtonText: 'Retry',
            cancelButtonText: 'Cancel',
            allowOutsideClick: false,
          }).then((result) => {
            if (result.isConfirmed) {
              Swal.fire({
                title: "Auto close alert!",
                text: "Fetching Location",
                timer: 5000,
                onOpen: function () {
                  Swal.showLoading();
                  getLocation();
                }
              });
            }
          });
        }
      );
    };

    getLocation()

    //for table functionality use
    this.dtOptions = {
      pagingType: 'full_numbers',
      ordering: true, // Enable sorting
      serverSide: true,
      processing: true,
      scrollCollapse: true,
      scrollY: 400,
      scrollX: true,
      lengthMenu: [5, 10, 15, 25, 50, 100],
      pageLength: 5,


      ajax: (dataTablesParameters: any, callback) => {


        const searchQueries = dataTablesParameters.columns.map(column => column.search.value); // Extract the search query values from each column

        // Exclude the "order" parameter from the request
        // delete dataTablesParameters.order;

        dataTablesParameters.pageSize = dataTablesParameters.length;
        dataTablesParameters.pageNumber = (dataTablesParameters.start / dataTablesParameters.length) + 1;
        dataTablesParameters.searchTerm = dataTablesParameters.search.value



        this.http
          .post<DataTableResponse>('http://localhost:3000/api/pricing/city/paginate', dataTablesParameters)
          .subscribe(response => {





            this.cityList = Object.values(response.data);



            callback({
              recordsTotal: response.recordsTotal,// Total number of records on the server
              recordsFiltered: response.recordsTotal, // Total number of records after filtering
              data: response.data // Limited data for the current page
            });
          });

      },
      columns: [
        // Define your column configuration here

        {
          data: 'countryName',
          orderable: true,
          className: 'custom-class',
          width: '20%'
        },
        {
          data: 'cityName',
          orderable: true,
          width: '60%'
        },
        // {
        //   data: 'serviceArea',
        //   orderable: false,
        //   render: (data, type, row) => {
        //     const points = row.serviceArea.coordinates
        //       .map(coord => coord.join(','))
        //       .join(' ');
        //     return `                        
        //     <svg style="width: 100%; height: 100%;">
        //     <polygon appSvgPolygon [points]=${points}></polygon>
        //     </svg>
        //     `
        //   },
        // },
        {
          // Column for edit button
          data: null,
          orderable: false,
          width: '20%',

          render: function (data, type, row) {
            return '<button class="btn btn-dark edit-btn" data-id="' + data._id + '"><i class="mdi mdi-eye-outline text-primary"></i>Edit</button>';
          },
        },
      ]
    };
  }





  @HostListener('click', ['$event.target']) //on edit button listerner
  async onEditButtonClick(target: HTMLElement) {  //async on edit button click event handler
    if (target.classList.contains('edit-btn')) {  //checks class list for edit btn class
      const id = target.getAttribute('data-id'); //find id from row
      if (id) {
        this.isEdit = true
        this.editId = id

        const rowData = this.cityList.find((item) => item._id === id);    //find polygon data from array


        this.selectedCountry = rowData.countryName                        //set country name globally of that row 
        const countryObj = this.countryArr.find((item) => item.countryName === rowData.countryName)  //get country obj from array at locally  
        await this.onCountrySelect(countryObj)    //awaits from the response like selct country fetch zones of that country 
        this.searchValue = rowData.cityName
        this.searchInEl.nativeElement.value = this.searchValue  //set city name to the  input el        
        this.searchPosition = await this.googleMapService.cityToLocation(rowData.cityName); //find city coords for marker location
        this.oldserviceAreaCoords = rowData.serviceArea.coordinates[0]
        this.mapApi.setCenter(this.searchPosition); //set marker location center 
        this.searchMarker.setPosition(this.searchPosition) //setMark
        this.searchMarker.setAnimation(google.maps.Animation.BOUNCE); //setAniman=tion
        this.searchControl.clearValidators(); //clearvalidators
        this.searchControl.updateValueAndValidity();
        this.countryControl.disable(); //disable controls
        this.searchControl.disable(); //disable controls



        this.oldPolygon = this.onMapPolygons.find(polygon => polygon.get('polyId') === id);   //find polygon by id from available polygons in map and save it in oldpolygon
        this.zonePolygon = this.oldPolygon
        this.zonePolygon.setEditable(true); //set only that polygon editable
        this.zonePolygon.setOptions({
          strokeColor: '#fe7096',   //set highlight polygon that 
          fillColor: '#cc2127',
        });


        enableCoordinatesChangedEvent(this.zonePolygon)  //function to enable event on zone polygon

        google.maps.event.addListener(  //get update from function 
          this.zonePolygon,
          "getupdatedCoords",
          async () => {

            console.warn(
              "Coordinates changed!",
              this.serviceAreaCoords = await extractGeoJsonDataa(this.zonePolygon)
            );
          }
        );







      }
    }
  }

  convertCoordinatesToSVGPoints(coordinates: number[][]): string {
    return coordinates.map(coord => coord.join(',')).join(' ');
  }


  ngAfterViewInit() {

    this.dtTrigger.next();
  }


  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
    if (this.changePositionSubscription) {

      this.changePositionSubscription.unsubscribe();
    }
  }


}





function enableCoordinatesChangedEvent(polygon) {
  const paths = polygon.getPaths();
  paths.forEach(function (path) {
    google.maps.event.addListener(path, "insert_at", function () {
      triggerCoordinatesChanged(polygon);
    });
    google.maps.event.addListener(path, "set_at", function () {
      triggerCoordinatesChanged(polygon);
    });
    google.maps.event.addListener(path, "remove_at", function () {
      triggerCoordinatesChanged(polygon);
    });
  });
}

function triggerCoordinatesChanged(polygon) {
  google.maps.event.trigger(polygon, "getupdatedCoords"); //  'coordinates_changed' event on the polygon cutom evnets
}

// function extractPolygonPoints(data) {





// var MVCarray = data.getPath().getArray();

// var to_return = MVCarray.map(function (point) {
//   return `(${point.lat()},${point.lng()})`;
// });
// // first and last must be same
// return to_return.concat(to_return[0]).join(',');
// }
function extractGeoJsonDataa(polygon: google.maps.Polygon) {
  const path = polygon.getPath();
  const coordinatesArr = path.getArray().map((point) => [point.lng(), point.lat()]);
  // Check if the polygon is closed (first point matches last point)
  if (coordinatesArr.length > 2) {
    const firstPoint = coordinatesArr[0];
    const lastPoint = coordinatesArr[coordinatesArr.length - 1];

    if (firstPoint[0] !== lastPoint[0] || firstPoint[1] !== lastPoint[1]) {
      // Add the first point as the last point to close the loop
      coordinatesArr.push(firstPoint);
    }
  }

  return coordinatesArr;
}




// Create a backend API to handle the creation of a zone/city inside a country and store the data in MongoDB.

// Implement the necessary Angular components and services to send the zone/city creation data to the backend API.



// Handle the Autocomplete API responses and extract the selected city's name and other relevant data.

// Task 4: Prevent entry of duplicate city names
// Add validation logic on the backend to check for duplicate city names within a country before saving the data to MongoDB.

// Display appropriate error messages on the frontend if a duplicate city name is detected.

// Task 5: Editable zone field, uneditable country field
// In the frontend, make the zone/city field editable by the user.

// Disable the country field to prevent users from modifying it once selected from the dropdown.

// Task 6: Display cities (zones) for a selected country
// Create a backend API to fetch cities/zones based on the selected country from MongoDB.

// Use Angular to call the backend API and display the list of cities/zones for the selected country.

