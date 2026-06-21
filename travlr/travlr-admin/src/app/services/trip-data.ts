import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';
import { Authentication } from './authentication';

@Injectable({
  providedIn: 'root'
})
export class TripData {
  private http = inject(HttpClient);
  private authentication = inject(Authentication);

  private apiBaseUrl = 'http://localhost:3000/api';

  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(`${this.apiBaseUrl}/trips`);
  }

  public getTrip(code: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.apiBaseUrl}/trips/${code}`);
  }

  public addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(
      `${this.apiBaseUrl}/trips`,
      trip,
      { headers: this.getAuthHeader() }
    );
  }

  public updateTrip(code: string, trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiBaseUrl}/trips/${code}`,
      trip,
      { headers: this.getAuthHeader() }
    );
  }

  public deleteTrip(code: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiBaseUrl}/trips/${code}`,
      { headers: this.getAuthHeader() }
    );
  }

  private getAuthHeader(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.authentication.getToken()}`
    });
  }
}