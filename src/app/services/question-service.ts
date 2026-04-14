import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Question } from '../models/Question';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {

  private baseUrl = `${environment.apiUrl}/question`;

  constructor(private http: HttpClient) {}

  addQuestion(question: Question): Observable<Question> {
    return this.http.post<Question>(this.baseUrl, question);
  }
}