"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length,
        r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc,
        d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else
        for (var i = decorators.length - 1; i >= 0; i--)
            if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.GmapsComponent = void 0;
var core_1 = require("@angular/core");
var GmapsComponent = /** @class */ (function () {
    function GmapsComponent(formBuilder) {
        this.formBuilder = formBuilder;
        // initial center position for the map
        // lat: number = 0;
        // lng: number = 0;
        // google maps zoom level
        this.zoom = 8;
        // create a coordinates variable 
        this.coordinates = {
            lat: 1,
            lng: 2
        };
        // create a mapOptions variable
        this.mapOptions = {
            center: this.coordinates,
            zoom: this.zoom
        };
        this.markers = [{
                lat: 51.673858,
                lng: 7.815982,
                label: 'A',
                draggable: true
            },
            {
                lat: 51.373858,
                lng: 7.215982,
                label: 'B',
                draggable: false
            },
            {
                lat: 51.723858,
                lng: 7.895982,
                label: 'C',
                draggable: true
            }
        ];
        this.searchForm = this.formBuilder.group({
            searchLoc: ['']
        });
    } //searchform
    GmapsComponent.prototype.ngOnInit = function () {
        throw new Error('Method not implemented.');
    };
    //create a marker variable for the map
    GmapsComponent.prototype.searchLoc = function () {
        var searchValue = this.searchForm.get('search').value;

    };
    GmapsComponent.prototype.mapInitializer = function () {
        var _this = this;
        if (navigator.geolocation) {
            //get position 
            navigator.geolocation.getCurrentPosition(function (position) {
                //update position
                _this.coordinates.lat = position.coords.latitude;
                _this.coordinates.lng = position.coords.longitude;
                // const coordinates = new google.maps.LatLng(this.lat, this.lng);
                var mapOptions = {
                    center: _this.coordinates,
                    zoom: _this.zoom
                };
                _this.mapApi = new google.maps.Map(_this.gmapEl.nativeElement, mapOptions);
                _this.marker = new google.maps.Marker({
                        location: _this.coordinates
                    }),
                    _this.marker.setMap(_this.mapApi);
                (function (error) {
                    console.error('Error getting current location:', error);
                });
            });
        } else {
            console.error('Geolocation is not supported by this browser.');
        }
    };
    //call after viewINitted
    GmapsComponent.prototype.ngAfterViewInit = function () {
        this.mapInitializer();
    };
    // create a mapInitializer() function.
    // mapInitializer() {
    //   this.mapApi = new google.maps.Map(this.gmapEl.nativeElement,
    //     this.mapOptions);
    //   this.marker = new google.maps.Marker({
    //     position: this.coordinates,
    //     map: this.mapApi,
    //   });
    //   this.marker.setMap(this.mapApi);
    // }
    GmapsComponent.prototype.clickedMarker = function (label, index) {

    };
    GmapsComponent.prototype.mapClicked = function ($event) {
        this.markers.push({
            lat: $event.coords.lat,
            lng: $event.coords.lng,
            draggable: true
        });
    };
    GmapsComponent.prototype.markerDragEnd = function (m, $event) {

    };
    __decorate([
        core_1.ViewChild('mapContainer', {
            static: false
        })
    ], GmapsComponent.prototype, "gmapEl");
    GmapsComponent = __decorate([
        core_1.Component({
            selector: 'app-gmaps',
            templateUrl: './gmaps.component.html',
            styleUrls: ['./gmaps.component.scss']
        })
    ], GmapsComponent);
    return GmapsComponent;
}());
exports.GmapsComponent = GmapsComponent;