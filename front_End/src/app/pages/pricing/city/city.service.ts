import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { API_ENDPOINTS } from 'src/app/constants/api-endpoints';
import { CityData } from './cityData';

@Injectable({
  providedIn: 'root'
})


export class CityService {

  private apiUrl = environment.serverUrl + API_ENDPOINTS.city

  constructor(private http: HttpClient) {

  }

  /**
   * 
   * @param cityData 
   * @returns MAke request  with city data 
   * 
   */

  public addCityService(cityData: CityData): Observable<any> {
    return this.http.post<any>(this.apiUrl, cityData);
  }


  /**
  * @description :Method to get a All Zones 
  * 
  */

  public getCities(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  /**
   * 
   * @param countryName 
   * @returns Method to get a All Zones BY Country
   */

  public getCountryCities(countryId: string): Observable<any> { //param as country name
    let params = new HttpParams().set('countryName', countryId)
    return this.http.get<any>(this.apiUrl, { params });
  }



  /**
   * 
   * @param cityData 
   * @param id 
   * @returns update city data
   */

  public editCityService(cityData: CityData, id: string): Observable<any> {

    return this.http.patch<any>(this.apiUrl + `/${id}`, cityData);
  }

}

