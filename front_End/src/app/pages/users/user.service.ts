import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { API_ENDPOINTS } from 'src/app/constants/api-endpoints';
import { DataTableResponse } from 'src/app/shared/interfaces/data-table-response';
// import { UserData } from './userData';

@Injectable({
  providedIn: 'root'
})

export class UserService {


  private apiUrl = environment.serverUrl + API_ENDPOINTS.users;
  constructor(private http: HttpClient) {

  }

  /**
   * Add a new user
   * @param userData The data of the user to be added
   * @returns Observable<any>
   */

  public addUser(userData: any): Observable<any> {


    return this.http.post<any>(this.apiUrl, userData);
  }

  /**
   * Get all users
   * @returns Observable<any>
   */
  public getUsers(params: any): Observable<DataTableResponse> {
    this.apiUrl = this.apiUrl + '/paginate'
    return this.http.post<DataTableResponse>(this.apiUrl,params);
  }


  /**
   * Get user by ID
   * @param id The ID of the user to be fetched
   * @returns Observable<any>
   */
  public getUserById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }


  /**
   * Update user data
   * @param userData The updated data of the user
   * @param id The ID of the user to be updated
   * @returns Observable<any>
   */
  public updateUser(userData: any, id: string): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/${id}`, userData);
  }


  /**
   * Delete a user
   * @param id The ID of the user to be deleted
   * @returns Observable<any>
   */
  public deleteUser(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);

  }
}
