import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { API_ENDPOINTS } from 'src/app/constants/api-endpoints';
import { DriverData } from './driverData';
import { DataTableResponse } from 'src/app/shared/interfaces/data-table-response';

@Injectable({
  providedIn: 'root'
})

export class DriverlistService {

  private apiUrl = environment.serverUrl + API_ENDPOINTS.drivers
  constructor(private http: HttpClient) {

  }

  /**
   * Add a new driver
   * @param driverData The data of the driver to be added
   * @returns Observable<any>
   */

  public addDriver(driverData: any): Observable<any> {
    console.log(driverData);

    return this.http.post<any>(this.apiUrl, driverData);
  }


  /**
   * Get all drivers
   * @returns Observable<any>
   */
  public getDrivers(params: any): Observable<DataTableResponse> {
    const paginateUrl = this.apiUrl + '/paginate'
    return this.http.post<DataTableResponse>(paginateUrl, params);
  }



  /**
   * Get driver by ID
   * @param id The ID of the driver to be fetched
   * @returns Observable<any>
   */
  public getDriverById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }


  /**
   * Update driver data
   * @param driverData The updated data of the driver
   * @param id The ID of the driver to be updated
   * @returns Observable<any>
   */
  public updateDriver(driverData: any, id: string): Observable<any> {
    console.log(driverData,id);
    
    return this.http.patch<any>(`${this.apiUrl}/${id}`, driverData);
  }


  /**
   * Delete a driver
   * @param id The ID of the driver to be deleted
   * @returns Observable<any>
   */
  public deleteDriver(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }


  // Add other driver-related methods as needed...

  // public getCountryZones(countryName: string): Observable<any> { //param as country name
  //   let params = new HttpParams().set('countryName', countryName)
  //   return this.http.get<any>(this.apiUrl, { params });
  // }
}


