import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Result } from '../models/Result';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ResultService {

  private baseUrl = `${environment.apiUrl}/result`;

  constructor(private http: HttpClient) {}

  submitResult(result: Result): Observable<Result> {
    return this.http.post<Result>(this.baseUrl, result);
  }

  getResultsByUser(userId: number): Observable<Result[]> {
    return this.http.get<Result[]>(`${this.baseUrl}/${userId}`);
  }
}