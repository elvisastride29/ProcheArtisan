import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Category, PublicArtisan, Service, SubscriptionPlan } from '../models';

@Injectable({ providedIn: 'root' })
export class PublicApiService {
  constructor(private readonly http: HttpClient) {}

  categories() {
    return this.http.get<Category[]>(`${environment.apiUrl}/catalog/categories`);
  }

  services(categoryId: number) {
    return this.http.get<Service[]>(`${environment.apiUrl}/catalog/categories/${categoryId}/services`);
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
    return this.http.get<SubscriptionPlan[] | { plans: SubscriptionPlan[] }>(
      `${environment.apiUrl}/subscription-plans`,
    );
  }
}
