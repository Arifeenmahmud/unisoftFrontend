

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoanService {

  private baseUrl = 'http://localhost:8080/loans';

  constructor(private http: HttpClient) {}

  getLoans(status?: string): Observable<any> {
    let params = new HttpParams();
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get(this.baseUrl, { params });
  }

  getLoanSummary(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}/summary`);
  }

  createLoan(payload: any): Observable<any> {
    return this.http.post(this.baseUrl, payload);
  }
}
