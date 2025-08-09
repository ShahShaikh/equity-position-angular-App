import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Positions } from '../models/position.model';

@Injectable({
  providedIn: 'root'
})
export class PositionService {
  private apiUrl = 'http://localhost:5240/transactions/positions';  //API URL

  constructor(private http: HttpClient) { }

  getPositions(): Observable<Positions> {
    return this.http.get<Positions>(this.apiUrl);
  }
  
}