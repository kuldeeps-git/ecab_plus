import { LatLng, Polygon } from '@agm/core';
import { ElementRef, Injectable } from '@angular/core';
import { Observable, Subject, from } from 'rxjs';
import { PositionUpdate } from './PositionUpdate';
import { ZoneUpdate } from './ZoneUpdate';
import debug from 'debug';


const debugs = debug('mapServices');

declare var google: any;
/// <reference types="@types/google.maps" />

interface RouteInfo {
  estimatedDistance: string;
  estimatedTime: string;
  display: google.maps.DirectionsRenderer
}

@Injectable({
  providedIn: 'root'
})

export class GoogleMapService {

  constructor() { }



  /**
   * @variable
  */

  oldPolygon: google.maps.Polygon
  // mapApi: any = google.maps.Map;
  // marker: any = google.maps.Marker;
  autocomplete: any = google.maps.places.Autocomplete;
  mapInitialized: boolean = false;
  // markers: google.maps.Marker[] = [];
  polygonArr: google.maps.Polygon[] = [];


  /**
   * @method
   * @returns current LOcation promise
   */

  //return current location
  getCurrentLocation(): Promise<{ lat: number; lng: number }> {
    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const coordinates = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            };
            resolve(coordinates);
          },
          (error) => {
            reject('Error getting current location: ' + error.message);
          }
        );
      } else {
        reject('Geolocation is not supported by this browser.');
      }
    });
  }


  //inmitialize maps div
  mapInitializer(gmapEl: ElementRef, coordinates: { lat: number; lng: number }, zoom: number) {

    return new google.maps.Map(gmapEl.nativeElement, {
      center: coordinates,
      zoom: zoom,
    });

  }

  // addMarker(position: { lat: number; lng: number }) {
  //   return marker = new google.maps.Marker({
  //     position: position,
  //     animation: google.maps.Animation.DROP,
  //     map: this.mapApi,
  //     draggable: true,
  //   });


  // }


  //events
  onMarkerDrag(marker: google.maps.Marker, inputEl: ElementRef) {


    return google.maps.event.addListener(marker, 'dragend', () => {
      const updatedPosition = marker.getPosition();
      const updatedLat = updatedPosition.lat();
      const updatedLng = updatedPosition.lng();



      this.updateMarkerPosition(marker, inputEl, updatedLat, updatedLng);
    });

  }







  createMarker(position: { lat: number; lng: number }, map: any): google.maps.Marker {


    return new google.maps.Marker({
      position: position,
      animation: google.maps.Animation.DROP,
      map: map,
      draggable: true,
    });
  }


  clearAllMarkers(markers: google.maps.Marker[]) {
    markers.forEach((marker) => {
      marker.setMap(null);
    });
  }




  // initAutoCmpltgetPos(autoComplete: google.maps.places.Autocomplete, map: google.maps.Map, inputEl: ElementRef) {

  //   const autocomplete = new google.maps.places.Autocomplete(inputEl.nativeElement);
  //   autocomplete.bindTo("bounds", map);

  //   return new Promise<google.maps.LatLng | null>((resolve, reject) => {
  //     autocomplete.addListener('place_changed', () => {   // Listen for the 'place_changed' event to get the selected place
  //       const place = autocomplete.getPlace();
  //       
  //       if (!place.geometry || !place.geometry.location || !place) {
  //         reject(new Error('Please select a location from the suggestions.'));
  //         resolve(null)
  //         return;
  //       }
  //       const position = place.geometry.location;

  //       resolve(position)
  //     })

  //   });

  // }





  private positionChangeSubject = new Subject<PositionUpdate>();  //subject to change location

  initAutoCmpltgetPos(autoComplete: google.maps.places.Autocomplete, map: google.maps.Map, inputEl: ElementRef, countryBound?: string) {
    const autocompleteOptions: google.maps.places.AutocompleteOptions = {};
    if (countryBound) {
      autocompleteOptions.componentRestrictions = { country: countryBound };
      autocompleteOptions.types = ['(cities)'];
    }

    const autocomplete = new google.maps.places.Autocomplete(inputEl.nativeElement, autocompleteOptions);
    autocomplete.bindTo('bounds', map);

    autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();
      // if (!this.isPlaceInCountry(place, countryBound)) {  // if not in country value by function enable this
      //   inputEl.nativeElement.value = '';
      // }
      if (!place.geometry || !place.geometry.location || !place) {
        const error = 'Please select a location from the suggestions.';
        this.positionChangeSubject.next(null);
        // this.positionChangeSubject.error(error); // Emit the error to the subject
      } else {
        const position = place.geometry.location;
        const cityBoundary = place.geometry.viewport;  // Get the city boundary (viewport)

        const PositionUpdate: PositionUpdate = {
          position: position,
          inputElement: inputEl,
          viewport: cityBoundary
        }
        this.positionChangeSubject.next(PositionUpdate); // Emit the position to the subject
      }
    });

  }


  getUpdatedPosition(): Observable<PositionUpdate> {    //  method to get the Observable of zonePosition

    return this.positionChangeSubject.asObservable();
  }


  /**
   * 
   * @param map 
   * @param fromPosition 
   * @param toPosition 
   * @returns 
   */

  async calcAndDisplayPath(
    map: google.maps.Map,
    fromPosition: google.maps.LatLng,
    toPosition: google.maps.LatLng
  ): Promise<RouteInfo> {

    const service = new google.maps.DirectionsService();
    const display = new google.maps.DirectionsRenderer({
      draggable: true,
      map: map,
    });

    let request = {
      origin: fromPosition,
      destination: toPosition,
      waypoints: [],
      travelMode: google.maps.TravelMode.DRIVING
    }


    try {
      const response = await service.route(request);
      display.setDirections(response);
      const route = response.routes[0].legs[0];
      const estimatedTime = route.duration.text;
      const estimatedDistance = route.distance.text;
      return { estimatedDistance, estimatedTime, display };
    } catch (err) {
      window.alert("Directions request failed due to " + err);
      throw err;
    }

  }

  /**
   * 
   * @param marker 
   * @param inputEl 
   * @param lat 
   * @param lng 
   */

  updateMarkerPosition(marker: any, inputEl: ElementRef, lat: number, lng: number) {
    marker.setPosition({ lat, lng });

    this.getAddressFromLat(lat, lng).then((address) => {
      if (address) {
        inputEl.nativeElement.value = address;
      }
    });

  }

  getAddressFromLat(lat: number, lng: number): Promise<string | null> {
    return new Promise((resolve) => {
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === 'OK' && results[0]) {
          const addressComponents = results[0].address_components; // Get the address components from the result
          addressComponents.shift(); // Remove the first index from the address components
          const formattedAddress = addressComponents.map(component => component.long_name).join(', '); // Concatenate the relevant components to form the final address
          resolve(formattedAddress);
        } else {
          resolve(null);
        }
      });
    });
  }



  getDrawingManagerPolygon() {
    return new google.maps.drawing.DrawingManager({
      drawingMode: google.maps.drawing.OverlayType.POLYGON,
      drawingControl: true,
      drawingControlOptions: {
        position: google.maps.ControlPosition.TOP_CENTER,
        drawingModes: [google.maps.drawing.OverlayType.POLYGON],
      },
      polygonOptions: {
        editable: true,
      },
    });
  }

  getPolygonArrCoordEvent(zoneCoords: LatLng[], drawingManager: google.maps.drawing.DrawingManager) {

    const polygons: google.maps.Polygon[] = [];
    return new Promise<google.maps.Polygon[] | null>((resolve) => {

      google.maps.event.addListener(
        drawingManager,
        'overlaycomplete',
        (event) => {

          let zonePolygon;
          if (event.type === google.maps.drawing.OverlayType.POLYGON) {
            zoneCoords.push(event.overlay.getPath().getArray());
            zonePolygon = event.overlay;
            polygons.push(zonePolygon);
            resolve(polygons)

          }
        }
      );
    })
  }


  private zoneChangeSubject = new Subject<ZoneUpdate>();  //subject to change location
  private overlayCompleteListener: (event: any) => void;

  getPolygonCoordEvent(map: google.maps.Map, zoneCheckPostion: google.maps.LatLng, drawingManager: google.maps.drawing.DrawingManager) {

    if (this.overlayCompleteListener) {
      google.maps.event.removeListener(this.overlayCompleteListener);
    }

    this.overlayCompleteListener = google.maps.event.addListener(drawingManager, 'overlaycomplete',
      (event: any) => {

        /**
         * @description This defines Local vars used
         */

        let zonePolygon = null;
        let zoneCoords = null;
        let ZoneUpdate: ZoneUpdate = { zonePolygon, zoneCoords }

        if (event.type === google.maps.drawing.OverlayType.POLYGON) {
          /**
           * extract POlygon Data from the event object
           */
          zoneCoords = event.overlay.getPath().getArray();
          zonePolygon = event.overlay;
          ZoneUpdate = { zonePolygon, zoneCoords }
          /**
           * @description Check if the ARea of polygon contains pin Location 
           */
          const isLocationCovered = this.checkZoneInOrOut(map, zoneCheckPostion, zonePolygon)

          /**
           * @description  check if the Location covered and the old polygon is available and new drawn 
           * then set old polygon to null only if the new polygon is valid unless keeps old valid polygon
           * @description for else part if polygon not valid remove its and passs null to subject 
           */
          if (isLocationCovered) {
            this.oldPolygon?.setMap(null);
            this.oldPolygon = zonePolygon
            this.zoneChangeSubject.next(ZoneUpdate);
          } else {
            this.zoneChangeSubject.next(null);
            zonePolygon.setMap(null)
          }
        }
      }
    );
  }


  getUpdatedZone(): Observable<ZoneUpdate> {
    return this.zoneChangeSubject.asObservable();
  }

  // checkZoneInOrOut(map: google.maps.Map, zoneCheckPostion: google.maps.LatLng, zonePolygonArr: google.maps.Polygon[]|google.maps.Polygon) {

  //   for (const polygon of zonePolygonArr) {
  //     if (google.maps.geometry.poly.containsLocation(zoneCheckPostion, polygon)) {
  //       return true;
  //     }
  //   }
  //   return false;
  // }

  checkZoneInOrOut(map: google.maps.Map, zoneCheckPostion: google.maps.LatLng, zonePolygonArr: google.maps.Polygon[] | google.maps.Polygon) {


    const polygons = Array.isArray(zonePolygonArr) ? zonePolygonArr : [zonePolygonArr];

    try {
      for (const polygon of polygons) {
        if (google.maps.geometry.poly.containsLocation(zoneCheckPostion, polygon)) {

          return true;
        }


      }
    } catch (error) {

    }

    return false;
  }


  drawPolygonsOnMap(map: google.maps.Map, geojsonData: any[]): google.maps.Polygon[] {
    let polygonsArr: google.maps.Polygon[] = [];
    if (geojsonData.length === 0) {
      return polygonsArr;
    }


    geojsonData.forEach((data: any) => {
      if (data.serviceArea && data.serviceArea.type === 'Polygon' && data.serviceArea.coordinates) {
        const coordinates = data.serviceArea.coordinates[0]; //single-ring

        const polygonCoords: google.maps.LatLngLiteral[] = coordinates.map((coord: number[]) => {//take a ccordinates and convert it into gooogle map compataible lat lng mapping
          return { lat: coord[1], lng: coord[0] };
        });


        // Create a new Google Maps Polygon object with custom styles
        const polygon = new google.maps.Polygon({
          paths: polygonCoords,
          strokeColor: '#da8cff', // color
          strokeOpacity: 0.8,
          strokeWeight: 2,
          fillColor: '#007BFF', // fill color
          fillOpacity: 0.35, //opacity
          editable: false,
          highlighted: false,
          polyId: data._id
        });


        const infoWindowContent = `
        <div>
          <strong class="text-primary">${data.cityName}</strong>
        </div>
          `;

        const infoWindow = new google.maps.InfoWindow({
          content: infoWindowContent,
        });

        google.maps.event.addListener(polygon, 'click', (event: google.maps.PolyMouseEvent) => {
          infoWindow.setPosition(event.latLng);
          infoWindow.open(map);
          setTimeout(() => {
            infoWindow.close();
          }, 5000);
        });

        google.maps.event.addListener(polygon, 'mouseover', () => {
          if (!polygon.editable) {
            polygon.setOptions({
              strokeColor: '#9a55ff', // stroke color on hover
              fillColor: '#3498db', //  fill color on hover
            });
          }
        });

        google.maps.event.addListener(polygon, 'mouseout', () => {
          if (!polygon.editable) {
            polygon.setOptions({
              strokeColor: '#da8cff', //reset stroke color
              fillColor: '#007BFF', // Reset fill color
            });
          }
        });

        polygon.setMap(map);//polygon to the map


        polygonsArr.push(polygon);


      }


    });


    this.showPolygonsWithCenter(map, geojsonData)
    return polygonsArr;
  }



  removePolygonsFromMap(map: google.maps.Map, polygonsArr: google.maps.Polygon[]) {

    polygonsArr.forEach((polygon) => {
      polygon.setMap(null);
    });

    return polygonsArr = [];
  }

  showPolygonsWithCenter(map: google.maps.Map, geojsonData: any[]) {
    let bounds = new google.maps.LatLngBounds();//create bound box that user see all polygons


    geojsonData.forEach((data: any) => { // Iterate through all the polygons and extend the bounds to include their coordinates
      if (data.serviceArea && data.serviceArea.type === 'Polygon' && data.serviceArea.coordinates) {
        const coordinates = data.serviceArea.coordinates[0];


        coordinates.forEach((coord: number[]) => { // Extend bounds to include the coordinates of the current polygon 
          bounds.extend(new google.maps.LatLng(coord[1], coord[0]));//by the way extending th bound box
        });
      }
    });


    map.setCenter(bounds.getCenter());  // Center the map to the midpoint of the bounding box


    const zoomLevel = map.getZoom(); // Get the current zoom level
    const maxZoom = 15;               // max zoom for bounding boxes
    const padding = 50; // Set padding to avoid cutting off polygons at the edges

    const newZoom = Math.min(zoomLevel, maxZoom);
    map.setZoom(newZoom);
    map.fitBounds(bounds, padding);
  }



  showSteps(
    directionResult: google.maps.DirectionsResult,
    markerArray: google.maps.Marker[],
    stepDisplay: google.maps.InfoWindow,
    map: google.maps.Map
  ) {
    // For each step, place a marker, and add the text to the marker's infowindow.
    // Also attach the marker to an array so we can keep track of it and remove it
    // when calculating new routes.
    const myRoute = directionResult!.routes[0]!.legs[0]!;

    for (let i = 0; i < myRoute.steps.length; i++) {
      const marker = (markerArray[i] =
        markerArray[i] || new google.maps.Marker());

      marker.setMap(map);
      marker.setPosition(myRoute.steps[i].start_location);
      this.attachInstructionText(
        stepDisplay,
        marker,
        myRoute.steps[i].instructions,
        map
      );
    }
  }



  attachInstructionText(
    stepDisplay: google.maps.InfoWindow,
    marker: google.maps.Marker,
    text: string,
    map: google.maps.Map
  ) {
    google.maps.event.addListener(marker, "click", () => {
      // Open an info window when the marker is clicked on, containing the text
      // of the step.
      stepDisplay.setContent(text);
      stepDisplay.open(map, marker);
    });
  }


  calcTotalDistanceAndTime(result: google.maps.DirectionsResult) {
    let totalDistance = 0;
    let totalDuration = 0;
    const myroute = result.routes[0];

    if (!myroute) {
      return { distance: 0, duration: '' };
    }

    for (let i = 0; i < myroute.legs.length; i++) {
      totalDistance += myroute.legs[i]?.distance?.value || 0;
      totalDuration += myroute.legs[i]?.duration?.value || 0;
    }


    totalDistance = totalDistance / 1000; // Convert to kilometers
    const totalDurationText = this.formatDuration(totalDuration);


  }

  formatDuration(durationInSeconds: number): string {
    const hours = Math.floor(durationInSeconds / 3600);
    const minutes = Math.floor((durationInSeconds % 3600) / 60);
    const seconds = durationInSeconds % 60;

    let formattedDuration = '';
    if (hours > 0) {
      formattedDuration += hours + 'h ';
    }
    if (minutes > 0) {
      formattedDuration += minutes + 'm ';
    }
    if (seconds > 0) {
      formattedDuration += seconds + 's';
    }

    return formattedDuration.trim();
  }

  isPlaceInCountry(place: google.maps.places.PlaceResult, countryCode: string): boolean {
    if (!place.address_components) {
      return false;
    }
    for (const component of place.address_components) {
      if (component.types.includes('country') && component.short_name === countryCode) {
        return true;
      }
    }
    return false;
  }

  async cityToLocation(cityName: string): Promise<google.maps.LatLng> {
    const geocoder = new google.maps.Geocoder();

    try {
      const results = await new Promise((resolve, reject) => {
        geocoder.geocode({ address: cityName }, (results, status) => {
          if (status === "OK" && results.length > 0) {
            resolve(results);
          } else {
            reject(new Error("Geocode was not successful for the following reason: " + status));
          }
        });
      });

      const location = results[0].geometry.location;
      return location;
    } catch (error) {
      throw error;
    }
  }



}

// <head>
//   <script>
//     function initMap() {
//       var map = new google.maps.Map(document.getElementById('map'), {
//         center: {
//           lat: -40.6892,
//           lng: 74.0445,
//         },
//         zoom: 8,
//         mapTypeId: google.maps.MapTypeId.HYBRID,
//       });

//       var polyOptions = {
//         strokeWeight: 0,
//         fillOpacity: 0.45,
//         strokeColor: '#FF0000',
//         strokeOpacity: 0.8,
//         strokeWeight: 2,
//         fillColor: '#FF0000',
//         fillOpacity: 0.35,
//       };
//       // loads databased saved coordinates
//       var propertyCoords = '';
//       var points = [
//         {
//           lat: 25.774,
//           lng: -80.19,
//         },
//         {
//           lat: 18.466,
//           lng: -66.118,
//         },
//         {
//           lat: 32.321,
//           lng: -64.757,
//         },
//         {
//           lat: 25.774,
//           lng: -80.19,
//         },
//       ];

//       var existingPolygon = null;

//       var drawingManager = null;

//       if (typeof points !== 'undefined') {
//         if (!google.maps.Polygon.prototype.getBounds) {
//           google.maps.Polygon.prototype.getBounds = function () {
//             var bounds = new google.maps.LatLngBounds();
//             this.getPath().forEach(function (element, _) {
//               bounds.extend(element);
//             });
//             return bounds;
//           };
//         }

//         /**
//          * used for tracking polygon bounds changes within the drawing manager
//          */
//         google.maps.Polygon.prototype.enableCoordinatesChangedEvent =
//           function () {
//             var me = this,
//               isBeingDragged = false,
//               triggerCoordinatesChanged = function () {
//                 //broadcast normalized event
//                 google.maps.event.trigger(me, 'coordinates_changed');
//               };

//             //if  the overlay is being dragged, set_at gets called repeatedly, so either we can debounce that or igore while dragging, ignoring is more efficient
//             google.maps.event.addListener(me, 'dragstart', function () {
//               isBeingDragged = true;
//             });

//             //if the overlay is dragged
//             google.maps.event.addListener(me, 'dragend', function () {
//               triggerCoordinatesChanged();
//               isBeingDragged = false;
//             });

//             //or vertices are added to any of the possible paths, or deleted
//             var paths = me.getPaths();
//             paths.forEach(function (path, i) {
//               google.maps.event.addListener(path, 'insert_at', function () {
//                 triggerCoordinatesChanged();
//               });
//               google.maps.event.addListener(path, 'set_at', function () {
//                 if (!isBeingDragged) {
//                   triggerCoordinatesChanged();
//                 }
//               });
//               google.maps.event.addListener(path, 'remove_at', function () {
//                 triggerCoordinatesChanged();
//               });
//             });
//           };

//         function extractPolygonPoints(data) {
//           var MVCarray = data.getPath().getArray();

//           var to_return = MVCarray.map(function (point) {
//             return `(${point.lat()},${point.lng()})`;
//           });
//           // first and last must be same
//           return to_return.concat(to_return[0]).join(',');
//         }

//         existingPolygon = new google.maps.Polygon({
//           paths: points,
//           editable: true,
//           draggable: false,
//           map: map,
//           ...polyOptions,
//         });
//         map.fitBounds(existingPolygon.getBounds());

//         existingPolygon.enableCoordinatesChangedEvent();

//         google.maps.event.addListener(
//           existingPolygon,
//           'coordinates_changed',
//           function () {
//             console.warn(
//               'coordinates changed!',
//               extractPolygonPoints(existingPolygon)
//             );
//           }
//         );
//         // My guess is to use a conditional statement to check if the map has any coordinates saved?
//       } else {
//         drawingManager = new google.maps.drawing.DrawingManager({
//           drawingMode: google.maps.drawing.OverlayType.POLYGON,
//           drawingControlOptions: {
//             position: google.maps.ControlPosition.TOP_CENTER,
//             drawingModes: ['polygon'],
//           },
//           polylineOptions: {
//             editable: true,
//             draggable: true,
//           },
//           rectangleOptions: polyOptions,
//           circleOptions: polyOptions,
//           polygonOptions: polyOptions,
//           map: map,
//         });

//         google.maps.event.addListener(
//           drawingManager,
//           'overlaycomplete',
//           function (e) {
//             if (e.type !== google.maps.drawing.OverlayType.MARKER) {
//               // Switch back to non-drawing mode after drawing a shape.
//               drawingManager.setDrawingMode(null);
//               // Add an event listener that selects the newly-drawn shape when the user
//               // mouses down on it.
//               var newShape = e.overlay;
//               newShape.type = e.type;
//               google.maps.event.addListener(newShape, 'click', function (e) {
//                 if (e.vertex !== undefined) {
//                   if (
//                     newShape.type === google.maps.drawing.OverlayType.POLYGON
//                   ) {
//                     var path = newShape.getPaths().getAt(e.path);
//                     path.removeAt(e.vertex);
//                     if (path.length < 3) {
//                       newShape.setMap(null);
//                     }
//                   }
//                 }
//                 setSelection(newShape);
//               });
//             }
//             var coords = e.overlay.getPath().getArray();
//             document.getElementById('propertyCoordinates').value = coords;
//           }
//         );
//       }
//     }
//   </script>
// </head>

// <body>
//   <div id="propertyCoordinates"></div>
//   <div id="map" style="width: 100vw; height: 100vh"></div>

//   <script
//     async
//     defer
//     src="https://maps.googleapis.com/maps/api/js?key=YOUR_KEY&callback=initMap&libraries=drawing,geometry"
//   ></script>
// </body>
// const cron = require('node-cron');

// const taskQueue = [];

// // Function to add a task to the queue
// function addTaskToQueue(taskId, timeoutSeconds) {
//   const timestamp = Date.now() + timeoutSeconds * 1000;
//   taskQueue.push({ id: taskId, timeout: timestamp });
// }

// // Function to execute a task
// function executeTask(task) {
//   
//   // Perform your desired task here
// }

// // Simulate adding tasks to the queue with different timeout intervals
// addTaskToQueue('task1', 10); // Timeout in 10 seconds
// addTaskToQueue('task2', 30); // Timeout in 30 seconds

// // Schedule the cron job to run every 10 seconds
// const cronSchedule = '*/10 * * * * *'; // Runs every 10 seconds
// cron.schedule(cronSchedule, () => {
//   const currentTime = Date.now();

//   // Iterate through the task queue
//   for (let i = 0; i < taskQueue.length; i++) {
//     const task = taskQueue[i];

//     // Check if the task's timeout has been reached
//     if (currentTime >= task.timeout) {
//       executeTask(task);
//       // Remove the task from the queue after execution
//       taskQueue.splice(i, 1);
//       i--; // Adjust the index since we removed an item
//     }
//   }
// });


// If you have a high load with multiple requests and tasks, the approach of using a single cron job to manage the task queue might not scale well. As the number of tasks increases, processing them all within a single cron job execution could become a performance bottleneck.

// In scenarios with high loads, it's generally more appropriate to use a distributed task scheduling system or a job queue. There are various libraries and tools available for this purpose, such as:

// 1. **Bull**: A powerful, easy-to-use, and efficient job and message queue for Node.js.
//    - Website: https://optimalbits.github.io/bull/

// 2. **Bee-Queue**: A simple, fast, and robust job/task queue library for Node.js.
//    - GitHub: https://github.com/bee-queue/bee-queue

// 3. **Kue**: A feature-rich priority job queue for Node.js.
//    - GitHub: https://github.com/Automattic/kue

// 4. **Agenda**: A light-weight job scheduling library for Node.js.
//    - GitHub: https://github.com/agenda/agenda

// Using a job queue system allows you to offload the task scheduling and processing to multiple worker processes. Each worker can pull tasks from the queue independently, enabling parallel processing of tasks and scaling horizontally across multiple machines if needed.

// Here's how the general workflow might look:

// 1. Instead of a single cron job, tasks are added to the job queue whenever they need to be executed.

// 2. Workers independently pull tasks from the queue and process them. This distributes the load and allows for better scalability.

// 3. You can prioritize tasks, set retry policies, and manage task dependencies using the job queue library.

// 4. The job queue system ensures that tasks are executed reliably and efficiently, even under high loads.

// Keep in mind that setting up a job queue system introduces some complexity, especially when compared to a simple cron job. However, it provides a much more scalable and robust solution for managing large numbers of tasks in high-load scenarios.

// Choose the job queue library that best fits your requirements and consider the performance implications and resources available to your application. In highly demanding environments, it's worth investing the effort to set up a robust job queue system to handle the load efficiently.
