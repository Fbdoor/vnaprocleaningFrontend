import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ContactFormPayload {
  cleaningType: string;
  cleaningArea: string;
  squareFootage: number | null;
  rooms: number | null;
  bathrooms: number | null;
  description: string;
  services: string[];
  preferredDate: string | null;
  timeFrom: string;
  timeTo: string;
  email: string;
  phone: string;
  hasPets: boolean;
  specialInstructions: string;
  // Honeypot field: real visitors never fill this in, bots often do.
  website?: string;
}

export interface ContactFormResponse {
  success: boolean;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  constructor(private http: HttpClient) {}

  submit(payload: ContactFormPayload): Observable<ContactFormResponse> {
    return this.http.post<ContactFormResponse>(`${environment.apiUrl}/contact`, payload);
  }
}
