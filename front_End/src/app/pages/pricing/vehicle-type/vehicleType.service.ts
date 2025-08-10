import { Injectable } from '@angular/core';

import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { API_ENDPOINTS } from 'src/app/constants/api-endpoints';
import { VehicleData } from './vehicleData';

@Injectable({
  providedIn: 'root'
})
export class VehicleTypeService {

  private apiUrl = environment.serverUrl + API_ENDPOINTS.vehicleType

  constructor(private http: HttpClient) {

  }

  // Method to add a vehicle
  public addVehicle(vehicleData: any): Observable<any> {


    return this.http.post<any>(this.apiUrl, vehicleData);
  }

  // Method to get a vehicle
  public getVehicle(): Observable<any> {



    return this.http.get<any>(this.apiUrl);
  }
  // Method to update a vehicle

  public updateVehicle(vehicleData: any,id:string): Observable<any> {

    return this.http.patch<any>(this.apiUrl+`/${id}`, vehicleData);
  }





  

}

