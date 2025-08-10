import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from 'src/app/constants/api-endpoints';
import { VehiclePricingData } from './vehiclePricingData'

@Injectable({
  providedIn: 'root'
})
export class VehiclePricingService {

  private apiUrl = environment.serverUrl + API_ENDPOINTS.vehiclePricing;

  constructor(private http: HttpClient) { }

  /**
   * Add a new vehicle pricing
   * @param vehiclePricingData The data of the vehicle pricing to be added
   * @returns Observable<any>
   */
  public addVehiclePricing(vehiclePricingData: VehiclePricingData): Observable<any> {
    return this.http.post<any>(this.apiUrl, vehiclePricingData);
  }

  /**
   * Get all vehicle pricings
   * @returns Observable<any>
   */
  public getVehiclePricings(params: any): Observable<any> {

    const paginateUrl = this.apiUrl + '/paginate'

    return this.http.post<any>(paginateUrl, params);
  }

  /**
   * Get vehicle pricing by ID
   * @param id The ID of the vehicle pricing to be fetched
   * @returns Observable<any>
   */
  public getVehiclePricingById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  /**
   * Update vehicle pricing data
   * @param vehiclePricingData The updated data of the vehicle pricing
   * @param id The ID of the vehicle pricing to be updated
   * @returns Observable<any>
   */
  public updateVehiclePricing(vehiclePricingData: VehiclePricingData, id: string): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}`, vehiclePricingData);
  }

  /**
   * Delete a vehicle pricing
   * @param id The ID of the vehicle pricing to be deleted
   * @returns Observable<any>
   */
  public deleteVehiclePricing(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  // Add other vehicle pricing-related methods as needed...

}
