import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AppNotification, ClientReview, ClientServiceRequest, Paginated } from '../models';

@Injectable({ providedIn: 'root' })
export class ClientApiService {
  constructor(private readonly http: HttpClient) {}

  requests(status?: string, page = 1) {
    let params = new HttpParams().set('per_page', '50').set('page', String(page));
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<{ requests: ClientServiceRequest[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/client/requests`,
      { params },
    );
  }

  request(id: number) {
    return this.http.get<{ request: ClientServiceRequest }>(`${environment.apiUrl}/client/requests/${id}`);
  }

  createRequest(data: Record<string, string | number | File | File[] | null | undefined>) {
    const body = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === 'photos' && Array.isArray(value)) {
        value.forEach((file) => body.append('photos[]', file));
        return;
      }
      if (value instanceof File) {
        body.append(key, value);
        return;
      }
      if (value !== undefined && value !== null && value !== '') {
        body.append(key, String(value));
      }
    });
    return this.http.post<{ request: ClientServiceRequest }>(`${environment.apiUrl}/client/requests`, body);
  }

  cancelRequest(id: number, cancellation_reason?: string) {
    return this.http.post<{ request: ClientServiceRequest }>(
      `${environment.apiUrl}/client/requests/${id}/cancel`,
      { cancellation_reason: cancellation_reason || null },
    );
  }

  reviews(page = 1) {
    const params = new HttpParams().set('per_page', '50').set('page', String(page));
    return this.http.get<{ reviews: ClientReview[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/client/reviews`,
      { params },
    );
  }

  createReview(requestId: number, rating: number, comment: string) {
    return this.http.post<{ review: ClientReview }>(
      `${environment.apiUrl}/client/requests/${requestId}/review`,
      { rating, comment: comment || null },
    );
  }

  notifications(page = 1) {
    const params = new HttpParams().set('per_page', '40').set('page', String(page));
    return this.http.get<{
      notifications: AppNotification[];
      unread_count: number;
      meta: Paginated<unknown>['meta'];
    }>(`${environment.apiUrl}/notifications`, { params });
  }

  unreadCount() {
    return this.http.get<{ unread_count: number }>(`${environment.apiUrl}/notifications/unread-count`);
  }

  markRead(id: number) {
    return this.http.post(`${environment.apiUrl}/notifications/${id}/read`, {});
  }

  markAllRead() {
    return this.http.post(`${environment.apiUrl}/notifications/read-all`, {});
  }
}
