import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Category, PublicArtisan, PublicServiceRequest, Service, SubscriptionPlan } from '../models';

@Injectable({ providedIn: 'root' })
export class PublicApiService {
  constructor(private readonly http: HttpClient) {}

  categories() {
    return this.http
      .get<Category[] | { data: Category[] }>(`${environment.apiUrl}/catalog/categories`)
      .pipe(map((body) => this.unwrapList(body)));
  }

  services(categoryId: number) {
    return this.http
      .get<Service[] | { data: Service[] }>(`${environment.apiUrl}/catalog/categories/${categoryId}/services`)
      .pipe(map((body) => this.unwrapList(body)));
  }

  searchArtisans(filters: Record<string, string | number | undefined>) {
    let params = new HttpParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    });
    return this.http.get<{ artisans: PublicArtisan[]; meta: { total: number; current_page: number; last_page: number; per_page: number } }>(
      `${environment.apiUrl}/artisans`,
      { params },
    );
  }

  artisan(id: number) {
    return this.http.get<{ artisan: PublicArtisan }>(`${environment.apiUrl}/artisans/${id}`);
  }

  publicSettings() {
    return this.http.get<{ settings: Record<string, unknown> }>(`${environment.apiUrl}/settings/public`);
  }

  subscriptionPlans() {
    return this.http
      .get<SubscriptionPlan[] | { plans: SubscriptionPlan[]; data: SubscriptionPlan[] }>(
        `${environment.apiUrl}/subscription-plans`,
      )
      .pipe(map((body) => this.unwrapList(body)));
  }

  sendContact(payload: { name: string; email: string; subject: string; message: string }) {
    return this.http.post<{ message: string }>(`${environment.apiUrl}/contact`, payload);
  }

  recentRequests() {
    return this.http.get<{ requests: PublicServiceRequest[] }>(`${environment.apiUrl}/requests/recent`);
  }

  private unwrapList<T>(body: T[] | { data?: T[]; plans?: T[] }): T[] {
    return Array.isArray(body) ? body : (body?.data ?? body?.plans ?? []);
  }
}
