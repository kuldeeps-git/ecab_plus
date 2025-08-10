import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, ViewChildren, QueryList, ChangeDetectorRef } from '@angular/core';
import { LatLng, MouseEvent, Polygon } from '@agm/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { GoogleMapService } from '../shared/services/google-map.service';
import { ToastrService } from 'ngx-toastr';
declare var google: any

import Swal, { SweetAlertOptions } from 'sweetalert2'
import { Subscription, from } from 'rxjs';
import { PositionUpdate } from '../shared/services/PositionUpdate';
/// <reference types="@types/google.maps" />



@Component({
  selector: 'app-gmaps',
  templateUrl: './gmaps.component.html',
  styleUrls: ['./gmaps.component.scss']
})
export class GmapsComponent {


  //Forms
  searchForm: FormGroup;
  distanceForm: FormGroup;
  zoneForm: FormGroup;

  //booleans
  originError: boolean = false;
  destionationError: boolean = false;
  formSubmitted: boolean = false;
  currentLocation: boolean = false;
  showResult: boolean = false;
  showPath: boolean = false;
  isLoading: boolean = true;

  //map initilaizers
  zoom: number = 8;
  searchValue: string;
  currentLocaionCoordinates: any = { lat: '', lng: '' }         // google maps zoom level
  coordinates = { lat: 28.7041, lng: 77.1025 } // create a coordinates object   
  mapApi: any = google.maps.Map;  // create a map variable that contains the Google Maps API i
  markersArr: any = [];

  //aut0completes
  searchAutoCmplt: any = google.maps.places.Autocomplete;
  fromAutoCmplt: any = google.maps.places.Autocomplete;
  toAutoCmplt: any = google.maps.places.Autocomplete;
  zoneAutoCmplt: any = google.maps.places.Autocomplete;

  //positions
  searchPosition: google.maps.LatLng | null;
  fromPosition: google.maps.LatLng | null;
  toPosition: google.maps.LatLng | null;
  zoneCheckPosition: google.maps.LatLng | null;

  //saerch related
  searchMarker: google.maps.Marker;

  //distance variables
  estimatedDistance: any;
  estimatedTime: any;

  display: google.maps.DirectionsRenderer | null = null
  drawingManager: google.maps.drawing.DrawingManager | null = null

  //zone varables
  zoneArr: LatLng[] = []
  zonePolygon: google.maps.Polygon | null = null;
  zonePolygoneArr: google.maps.Polygon[] = [];
  cityBoundryPolygon: google.maps.Polygon | null = null;

  //eleements 

  @ViewChild('mapContainer', { static: false }) gmapEl: ElementRef<HTMLInputElement>;   // access to the DOM element created with ViewChild
  @ViewChild('searchInEl', { static: false }) searchInEl: ElementRef<HTMLInputElement>;     // access to the DOM element created with ViewChild
  @ViewChild('fromInEl', { static: false }) fromInEl: ElementRef<HTMLInputElement>;     // access to the DOM element created with ViewChild
  @ViewChild('toInEl', { static: false }) toInEl: ElementRef<HTMLInputElement>;     // access to the DOM element created with ViewChild
  @ViewChild('zoneInEl', { static: false }) zoneInEl: ElementRef<HTMLInputElement>;     // access to the DOM element created with ViewChild
  @ViewChildren('searchInEl, fromInEl, toInEl,zoneInEl') inputElements: QueryList<ElementRef<HTMLInputElement>>;

  //subscriptions
  private changePositionSubscription: Subscription;


  constructor(private formBuilder: FormBuilder, private googleMapService: GoogleMapService, private changeDetectorRef: ChangeDetectorRef, private toastr: ToastrService) {

    //forms
    this.searchForm = formBuilder.group({
      searchLoc: ['']
    })
    this.distanceForm = new FormGroup({
      fromLoc: new FormControl("", Validators.required),
      toLoc: new FormControl("", Validators.required),
    });
    this.zoneForm = formBuilder.group({
      zoneCheck: ['']
    })



    //subscribe observble events
    this.changePositionSubscription = this.googleMapService.getUpdatedPosition().subscribe((positionUpdate: PositionUpdate) => {
      const position = positionUpdate.position;
      const inputElement = positionUpdate.inputElement;
      // const cityBoundary = positionUpdate.viewport


      // const pathCoordinates = [
      //   new google.maps.LatLng(cityBoundary.Va.lo, cityBoundary.Ha.lo), // Southwest corner
      //   new google.maps.LatLng(cityBoundary.Va.hi, cityBoundary.Ha.lo), // Northwest corner
      //   new google.maps.LatLng(cityBoundary.Va.hi, cityBoundary.Ha.hi), // Northeast corner
      //   new google.maps.LatLng(cityBoundary.Va.lo, cityBoundary.Ha.hi), // Southeast corner
      // ];

      // const polygon = new google.maps.Polygon({
      //   paths: pathCoordinates,
      //   map: this.mapApi, // Replace "yourMapInstance" with your actual map instance
      //   fillColor: '#00FF00', // Customize the polygon color
      //   fillOpacity: 0.5,
      //   strokeColor: '#00FF00', // Customize the polygon border color
      //   strokeOpacity: 1.0,
      //   strokeWeight: 2.0,
      // });
      if (inputElement == this.searchInEl) {

        this.searchPosition = position;
        this.searchMarker.setPosition(this.searchPosition)


      }


      if (inputElement == this.fromInEl) {
        this.fromPosition = position;




        if (this.fromPosition && this.toPosition) {
          this.drawUpdatePath()
        } else if (!this.toPosition) {
          this.showDangerToast("Please Choose Destination Location", this.toInEl)
        }

      }
      if (inputElement == this.toInEl) {
        this.toPosition = position

        if (this.fromPosition && this.toPosition) {
          this.drawUpdatePath()
        } else if (!this.fromPosition) {
          this.showDangerToast("Please Choose Origin Location", this.fromInEl)
        }

      }

      if (inputElement == this.zoneInEl) {

        this.zoneCheckPosition = position
      }
    });

  }







  //methosds
  resetForm() {
    this.display.setMap(null)
    this.distanceForm.reset()
    this.showResult = false;
    this.toPosition = null
    this.fromPosition = null;
  }
  searchLoc() {
    this.searchValue = this.searchForm.get('searchLoc').value;

  }

  checkZone() {
    if (!Array.isArray(this.zonePolygoneArr) || this.zonePolygoneArr.length === 0 || !(this.zonePolygoneArr[0] instanceof google.maps.Polygon)) {
      this.showWarningToast("Please Draw Polygon First");
      return;
    }
    else {
      setTimeout(() => {

        const result = this.googleMapService.checkZoneInOrOut(this.mapApi, this.zoneCheckPosition, this.zonePolygoneArr)

        Swal.fire({
          icon: result ? 'success' : 'error',
          title: result ? 'Inside Zone' : 'Outside Zone',
          showCancelButton: true,
          timer: 4000,
          allowOutsideClick: false,
        });
      }, 100);
    }

  }

  drawUpdatePath() {
    this.googleMapService.calcAndDisplayPath(this.mapApi, this.fromPosition, this.toPosition)
      .then(
        (response) => {
          this.estimatedDistance = response.estimatedDistance;
          this.estimatedTime = response.estimatedTime
          if (response.estimatedTime && response.estimatedTime) {
            this.showResult = true;
          }
          if (this.display) {


            this.display.setMap(null);
          }
          this.display = response.display

        })
      .catch((error) => {

      })
  }

  //toasters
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

  showWarningToast(error: string) {
    this.toastr.warning('<i class="mdi mdi-information-outline"></i> Warning', error, {
      progressBar: true,
      closeButton: true,
      positionClass: 'toast-top-center',
      enableHtml: true,
    })
  }


  ngOnInit(): void {

    setTimeout(() => {
      this.mapApi = this.googleMapService.mapInitializer(this.gmapEl, this.coordinates, this.zoom) //first initialize map api
    }, 0);
  }

  ngOnDestroy(): void {
    // Unsubscribe from the zonePositionSubscription in ngOnDestroy to avoid memory leaks
    this.changePositionSubscription.unsubscribe();
  }



  ngAfterViewInit() {


    const getLocation = () => {
      this.isLoading = true;
      this.googleMapService.getCurrentLocation().then(
        async (coordinates) => {
          this.currentLocaionCoordinates = coordinates;
          this.isLoading = false;

          this.mapApi.setCenter(coordinates);
          this.searchMarker = this.googleMapService.createMarker(this.currentLocaionCoordinates, this.mapApi);
          this.googleMapService.onMarkerDrag(this.searchMarker, this.searchInEl);
          this.markersArr.push(this.searchMarker)
          this.googleMapService.initAutoCmpltgetPos(this.searchAutoCmplt, this.mapApi, this.searchInEl); //autocomplete initalization

          this.googleMapService.onMarkerDrag(this.searchMarker, this.searchInEl);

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

    if (this.searchInEl != undefined) {
      getLocation();
    }

    this.inputElements.changes.subscribe(async (elements: QueryList<ElementRef<HTMLInputElement>>) => {
      if (elements.length > 0) {
        // 
        // 
        // 


        if (this.searchInEl != undefined) {

          if (this.display && this.display instanceof google.maps.DirectionsRenderer) {
            this.display.setMap(null)
          }

          // remove the drawing manager from the map
          if (this.drawingManager && this.drawingManager instanceof google.maps.drawing.DrawingManager) {
            this.drawingManager.setMap(null);
            this.drawingManager = null;

          }

          // if (this.zonePolygon && this.zonePolygon instanceof google.maps.Polygon) {
          //   this.zonePolygon.setMap(null);
          //   this.zonePolygon = null;
          //   
          // }



          // remove the polygons from the map
          if (!Array.isArray(this.zonePolygoneArr) || (this.zonePolygoneArr[0] instanceof google.maps.Polygon)) {
            if (Array.isArray(this.zonePolygoneArr)) {
              this.zonePolygoneArr.forEach((polygon) => {
                if (polygon instanceof google.maps.Polygon) {
                  polygon.setMap(null); // Remove each polygon from the map
                }
              });
            }
            this.zonePolygoneArr = []; // Clear the array
            this.zonePolygon = null;

          }
          this.showResult = false;
          this.fromPosition = null
          this.toPosition = null

          this.searchForm.reset()
          this.distanceForm.reset()
          this.zoneForm.reset()

          this.googleMapService.clearAllMarkers(this.markersArr)

          this.mapApi.setCenter(this.currentLocaionCoordinates);
          this.searchMarker = this.googleMapService.createMarker(this.currentLocaionCoordinates, this.mapApi);

          this.googleMapService.onMarkerDrag(this.searchMarker, this.searchInEl);

          this.markersArr.push(this.searchMarker);
          this.googleMapService.initAutoCmpltgetPos(this.searchAutoCmplt, this.mapApi, this.searchInEl); //autocomplete initalization
          this.googleMapService.onMarkerDrag(this.searchMarker, this.searchInEl);
        }




        if (this.fromInEl !== undefined && this.toInEl !== undefined) {


          // remove the drawing manager from the map
          if (this.drawingManager && this.drawingManager instanceof google.maps.drawing.DrawingManager) {
            this.drawingManager.setMap(null);
            this.drawingManager = null;

          }

          // // remove the polygon from the map
          // if (this.zonePolygon && this.zonePolygon instanceof google.maps.Polygon) {
          //   this.zonePolygon.setMap(null);
          //   this.zonePolygon = null;
          //   
          // }

          if (!Array.isArray(this.zonePolygoneArr) || (this.zonePolygoneArr[0] instanceof google.maps.Polygon)) {
            if (Array.isArray(this.zonePolygoneArr)) {
              this.zonePolygoneArr.forEach((polygon) => {
                if (polygon instanceof google.maps.Polygon) {
                  polygon.setMap(null); // Remove each polygon from the map
                }
              });
            }
            this.zonePolygoneArr = []; // Clear the array
            this.zonePolygon = null;

          }

          this.zoneForm.reset()
          this.searchForm.reset()

          this.googleMapService.clearAllMarkers(this.markersArr)

          try {
            this.googleMapService.initAutoCmpltgetPos(this.fromAutoCmplt, this.mapApi, this.fromInEl); //autocomplete initalization
          } catch (error) {
            this.showDangerToast(error, this.fromInEl)
          }
          try {
            this.googleMapService.initAutoCmpltgetPos(this.toAutoCmplt, this.mapApi, this.toInEl); //autocomplete initalization

          } catch (error) {
            this.showDangerToast(error, this.toInEl)
          }




        }


        if (this.zoneInEl != undefined) {
          if (this.display && this.display instanceof google.maps.DirectionsRenderer) {
            this.display.setMap(null)

          }
          this.showResult = false;
          this.fromPosition = null
          this.toPosition = null

          this.searchForm.reset()
          this.distanceForm.reset()
          this.googleMapService.clearAllMarkers(this.markersArr)
          this.mapApi.setCenter(this.currentLocaionCoordinates);

          this.drawingManager = this.googleMapService.getDrawingManagerPolygon(); //polyoptions
          this.drawingManager.setMap(this.mapApi) //set poly o map  

          try {
            this.googleMapService.initAutoCmpltgetPos(this.zoneAutoCmplt, this.mapApi, this.zoneInEl); //autocomplete initalization
            this.zonePolygoneArr = await this.googleMapService.getPolygonArrCoordEvent(this.zoneArr, this.drawingManager)     //event for poly coords

          } catch (error) {

          }
        }
      }
    });
    this.changeDetectorRef.detectChanges();
  }

}





