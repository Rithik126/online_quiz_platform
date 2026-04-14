import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Option } from '../models/Option';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OptionService {

  private baseUrl = `${environment.apiUrl}/option`;

  constructor(private http: HttpClient) {}

  addOption(option: Option): Observable<Option> {
    return this.http.post<Option>(this.baseUrl, option);
  }
}