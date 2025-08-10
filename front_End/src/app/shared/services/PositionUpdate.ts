


import { ElementRef } from "@angular/core";

/// <reference types="@types/google.maps" />

/**
 * @interface PositionUpdate
 */



export interface PositionUpdate {
    position: google.maps.LatLng | null;
    inputElement: ElementRef;
    viewport: any

}