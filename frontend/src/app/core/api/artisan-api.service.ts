import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  AppNotification,
  ArtisanAchievement,
  ArtisanLocation,
  ArtisanProfile,
  ArtisanServiceOffer,
  ArtisanSubscription,
  ClientReview,
  ClientServiceRequest,
  Paginated,
  PlanLimits,
  PlanUsage,
} from '../models';

@Injectable({ providedIn: 'root' })
export class ArtisanApiService {
  constructor(private readonly http: HttpClient) {}

  profile() {
    return this.http.get<{ profile: ArtisanProfile | null; message?: string }>(
      `${environment.apiUrl}/artisan/profile`,
    );
  }

  createProfile(
    fields: Record<string, string | number | string[] | null>,
    photo?: File | null,
    cipPhoto?: File | null,
  ) {
    return this.http.post<{ profile: ArtisanProfile }>(
      `${environment.apiUrl}/artisan/profile`,
      this.profileBody(fields, photo, cipPhoto),
    );
  }

  updateProfile(
    fields: Record<string, string | number | string[] | null>,
    photo?: File | null,
    cipPhoto?: File | null,
  ) {
    const body = this.profileBody(fields, photo, cipPhoto);
    if (body instanceof FormData) {
      return this.http.post<{ profile: ArtisanProfile }>(
        `${environment.apiUrl}/artisan/profile/update`,
        body,
      );
    }
    return this.http.put<{ profile: ArtisanProfile }>(`${environment.apiUrl}/artisan/profile`, body);
  }

  services() {
    return this.http.get<{ services: ArtisanServiceOffer[] }>(`${environment.apiUrl}/artisan/services`);
  }

  addService(service_id: number) {
    return this.http.post<{ service: ArtisanServiceOffer }>(`${environment.apiUrl}/artisan/services`, {
      service_id,
    });
  }

  setServiceActive(offerId: number, is_active: boolean) {
    return this.http.put<{ service: ArtisanServiceOffer }>(
      `${environment.apiUrl}/artisan/services/${offerId}`,
      { is_active },
    );
  }

  locations() {
    return this.http.get<{ locations: ArtisanLocation[] }>(`${environment.apiUrl}/artisan/locations`);
  }

  addLocation(payload: { city: string; district?: string | null; is_primary?: boolean }) {
    return this.http.post<{ location: ArtisanLocation }>(`${environment.apiUrl}/artisan/locations`, payload);
  }

  updateLocation(
    id: number,
    payload: { city?: string; district?: string | null; is_primary?: boolean },
  ) {
    return this.http.put<{ location: ArtisanLocation }>(
      `${environment.apiUrl}/artisan/locations/${id}`,
      payload,
    );
  }

  deleteLocation(id: number) {
    return this.http.delete<{ message: string }>(`${environment.apiUrl}/artisan/locations/${id}`);
  }

  achievements() {
    return this.http.get<{ achievements: ArtisanAchievement[] }>(
      `${environment.apiUrl}/artisan/achievements`,
    );
  }

  createAchievement(fields: Record<string, string | number | null>, image: File) {
    const body = new FormData();
    Object.entries(fields).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        body.append(key, String(value));
      }
    });
    body.append('image', image);
    return this.http.post<{ achievement: ArtisanAchievement }>(
      `${environment.apiUrl}/artisan/achievements`,
      body,
    );
  }

  deleteAchievement(id: number) {
    return this.http.delete<{ message: string }>(`${environment.apiUrl}/artisan/achievements/${id}`);
  }

  requests(status?: string, page = 1) {
    let params = new HttpParams().set('per_page', '200').set('page', String(page));
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<{ requests: ClientServiceRequest[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/artisan/requests`,
      { params },
    );
  }

  request(id: number) {
    return this.http.get<{ request: ClientServiceRequest }>(`${environment.apiUrl}/artisan/requests/${id}`);
  }

  availableRequests(page = 1) {
    const params = new HttpParams().set('per_page', '50').set('page', String(page));
    return this.http.get<{ requests: ClientServiceRequest[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/artisan/requests/available`,
      { params },
    );
  }

  expressInterest(id: number, message?: string) {
    return this.http.post<{ request: ClientServiceRequest }>(
      `${environment.apiUrl}/artisan/requests/${id}/interest`,
      { message: message || null },
    );
  }

  acceptRequest(id: number) {
    return this.http.post<{ request: ClientServiceRequest }>(
      `${environment.apiUrl}/artisan/requests/${id}/accept`,
      {},
    );
  }

  rejectRequest(id: number, rejection_reason?: string) {
    return this.http.post<{ request: ClientServiceRequest }>(
      `${environment.apiUrl}/artisan/requests/${id}/reject`,
      { rejection_reason: rejection_reason || null },
    );
  }

  completeRequest(id: number) {
    return this.http.post<{ request: ClientServiceRequest }>(
      `${environment.apiUrl}/artisan/requests/${id}/complete`,
      {},
    );
  }

  cancelRequest(id: number, cancellation_reason?: string) {
    return this.http.post<{ request: ClientServiceRequest }>(
      `${environment.apiUrl}/artisan/requests/${id}/cancel`,
      { cancellation_reason: cancellation_reason || null },
    );
  }

  reviews() {
    return this.http.get<{ reviews: ClientReview[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/artisan/reviews`,
    );
  }

  currentSubscription() {
    return this.http.get<{
      subscription: ArtisanSubscription | null;
      usage?: PlanUsage;
      entitlements?: PlanLimits;
    }>(`${environment.apiUrl}/artisan/subscription`);
  }

  subscriptions() {
    return this.http.get<{
      subscriptions: ArtisanSubscription[];
      meta: Paginated<unknown>['meta'];
    }>(`${environment.apiUrl}/artisan/subscriptions`);
  }

  subscribe(subscription_plan_id: number) {
    return this.http.post<{ subscription: ArtisanSubscription }>(
      `${environment.apiUrl}/artisan/subscriptions`,
      { subscription_plan_id },
    );
  }

  cancelSubscription(id: number) {
    return this.http.post<{ subscription: ArtisanSubscription }>(
      `${environment.apiUrl}/artisan/subscriptions/${id}/cancel`,
      {},
    );
  }

  notifications() {
    return this.http.get<{
      notifications: AppNotification[];
      unread_count: number;
      meta: Paginated<unknown>['meta'];
    }>(`${environment.apiUrl}/notifications`);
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

  private profileBody(
    fields: Record<string, string | number | string[] | null>,
    photo?: File | null,
    cipPhoto?: File | null,
  ) {
    if (photo || cipPhoto) {
      const body = new FormData();
      Object.entries(fields).forEach(([key, value]) => {
        if (key === 'specialties' && Array.isArray(value)) {
          value.forEach((item) => body.append('specialties[]', item));
          return;
        }
        if (value !== undefined && value !== null && value !== '') {
          body.append(key, String(value));
        }
      });
      if (photo) {
        body.append('photo', photo);
      }
      if (cipPhoto) {
        body.append('cip_photo', cipPhoto);
      }
      return body;
    }
    return fields;
  }
}
