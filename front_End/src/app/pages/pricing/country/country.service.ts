import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { API_ENDPOINTS } from 'src/app/constants/api-endpoints';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

export class CountryService {

  private apiUrl = environment.serverUrl + API_ENDPOINTS.country

  constructor(private http: HttpClient) {

  }

  // Method to add a country
  public addCountry(countryData: any): Observable<any> {
    console.log("AT a service", countryData);


    return this.http.post<any>(this.apiUrl, countryData);
  }
  // Method to add a country
  public getCountry(): Observable<any> {



    return this.http.get<any>(this.apiUrl);
  }
  // Method to Search a country
  public filterCountry(term: any): Observable<any> {




    return this.http.post<any>(this.apiUrl+`/search`,{term:term});
  }
}
