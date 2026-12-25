import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import {
  AdminArtisan,
  AdminStats,
  AppNotification,
  ArtisanSubscription,
  Category,
  ClientReview,
  ClientServiceRequest,
  Paginated,
  PlatformSetting,
  Service,
  SubscriptionPlan,
  User,
} from '../models';

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  constructor(private readonly http: HttpClient) {}

  stats() {
    return this.http.get<{ stats: AdminStats }>(`${environment.apiUrl}/admin/stats`);
  }

  artisans(verification_status?: string) {
    let params = new HttpParams();
    if (verification_status) {
      params = params.set('verification_status', verification_status);
    }
    return this.http.get<{ artisans: AdminArtisan[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/admin/artisans`,
      { params },
    );
  }

  pendingArtisans() {
    return this.http.get<{ artisans: AdminArtisan[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/admin/artisans/pending`,
    );
  }

  artisan(id: number) {
    return this.http.get<{
      artisan: AdminArtisan;
      requests?: ClientServiceRequest[];
      reviews?: ClientReview[];
      subscription?: ArtisanSubscription | null;
    }>(`${environment.apiUrl}/admin/artisans/${id}`);
  }

  verifyArtisan(id: number) {
    return this.http.post<{ artisan: AdminArtisan }>(`${environment.apiUrl}/admin/artisans/${id}/verify`, {});
  }

  rejectArtisan(id: number, rejection_reason?: string) {
    return this.http.post<{ artisan: AdminArtisan }>(`${environment.apiUrl}/admin/artisans/${id}/reject`, {
      rejection_reason: rejection_reason || null,
    });
  }

  suspendArtisan(id: number) {
    return this.http.post<{ artisan: AdminArtisan }>(`${environment.apiUrl}/admin/artisans/${id}/suspend`, {});
  }

  reopenArtisan(id: number) {
    return this.http.post<{ artisan: AdminArtisan }>(`${environment.apiUrl}/admin/artisans/${id}/reopen`, {});
  }

  restoreArtisan(id: number) {
    return this.http.post<{ artisan: AdminArtisan }>(`${environment.apiUrl}/admin/artisans/${id}/restore`, {});
  }

  clients() {
    return this.http.get<{ clients: User[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/admin/clients`,
    );
  }

  client(id: number) {
    return this.http.get<{
      client: User;
      requests_count: number;
      reviews_count?: number;
      requests?: ClientServiceRequest[];
      reviews?: ClientReview[];
    }>(`${environment.apiUrl}/admin/clients/${id}`);
  }

  updateClient(id: number, payload: Partial<Pick<User, 'first_name' | 'last_name' | 'phone' | 'account_status'>>) {
    return this.http.put<{ client: User }>(`${environment.apiUrl}/admin/clients/${id}`, payload);
  }

  categories() {
    return this.http.get<{ categories: Category[] }>(`${environment.apiUrl}/admin/categories`);
  }

  createCategory(payload: Partial<Category> & { name: string }) {
    return this.http.post<{ category: Category }>(`${environment.apiUrl}/admin/categories`, payload);
  }

  updateCategory(id: number, payload: Partial<Category>) {
    return this.http.put<{ category: Category }>(`${environment.apiUrl}/admin/categories/${id}`, payload);
  }

  services(categoryId?: number) {
    let params = new HttpParams();
    if (categoryId) {
      params = params.set('category_id', String(categoryId));
    }
    return this.http.get<{ services: Service[] }>(`${environment.apiUrl}/admin/services`, { params });
  }

  createService(payload: Partial<Service> & { name: string; category_id: number }) {
    return this.http.post<{ service: Service }>(`${environment.apiUrl}/admin/services`, payload);
  }

  updateService(id: number, payload: Partial<Service>) {
    return this.http.put<{ service: Service }>(`${environment.apiUrl}/admin/services/${id}`, payload);
  }

  requests(filters?: {
    status?: string;
    moderation_status?: string;
    category_id?: number;
    visibility?: string;
    q?: string;
  }) {
    let params = new HttpParams().set('per_page', '200');
    if (filters?.status) {
      params = params.set('status', filters.status);
    }
    if (filters?.moderation_status) {
      params = params.set('moderation_status', filters.moderation_status);
    }
    if (filters?.category_id) {
      params = params.set('category_id', String(filters.category_id));
    }
    if (filters?.visibility) {
      params = params.set('visibility', filters.visibility);
    }
    if (filters?.q) {
      params = params.set('q', filters.q);
    }
    return this.http.get<{ requests: ClientServiceRequest[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/admin/requests`,
      { params },
    );
  }

  request(id: number) {
    return this.http.get<{ request: ClientServiceRequest }>(`${environment.apiUrl}/admin/requests/${id}`);
  }

  approveRequest(id: number) {
    return this.http.post<{ request: ClientServiceRequest }>(
      `${environment.apiUrl}/admin/requests/${id}/approve`,
      {},
    );
  }

  rejectRequest(id: number, reason: string) {
    return this.http.post<{ request: ClientServiceRequest }>(
      `${environment.apiUrl}/admin/requests/${id}/reject`,
      { reason },
    );
  }

  reviews(moderation_status?: string) {
    let params = new HttpParams().set('per_page', '50');
    if (moderation_status) {
      params = params.set('moderation_status', moderation_status);
    }
    return this.http.get<{ reviews: ClientReview[]; meta: Paginated<unknown>['meta'] }>(
      `${environment.apiUrl}/admin/reviews`,
      { params },
    );
  }

  hideReview(id: number) {
    return this.http.post<{ review: ClientReview }>(`${environment.apiUrl}/admin/reviews/${id}/hide`, {});
  }

  publishReview(id: number) {
    return this.http.post<{ review: ClientReview }>(`${environment.apiUrl}/admin/reviews/${id}/publish`, {});
  }

  subscriptions(status?: string) {
    let params = new HttpParams().set('per_page', '50');
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<{
      subscriptions: ArtisanSubscription[];
      meta: Paginated<unknown>['meta'];
    }>(`${environment.apiUrl}/admin/subscriptions`, { params });
  }

  activateSubscription(id: number) {
    return this.http.post<{ subscription: ArtisanSubscription }>(
      `${environment.apiUrl}/admin/subscriptions/${id}/activate`,
      {},
    );
  }

  plans() {
    return this.http.get<{ plans: SubscriptionPlan[] }>(`${environment.apiUrl}/admin/subscription-plans`);
  }

  createPlan(payload: Partial<SubscriptionPlan> & { name: string; slug: string; price_amount: number; currency: string; duration_days: number }) {
    return this.http.post<{ plan: SubscriptionPlan }>(`${environment.apiUrl}/admin/subscription-plans`, payload);
  }

  updatePlan(id: number, payload: Partial<SubscriptionPlan>) {
    return this.http.put<{ plan: SubscriptionPlan }>(`${environment.apiUrl}/admin/subscription-plans/${id}`, payload);
  }

  deactivatePlan(id: number) {
    return this.http.post<{ plan: SubscriptionPlan }>(
      `${environment.apiUrl}/admin/subscription-plans/${id}/deactivate`,
      {},
    );
  }

  settings() {
    return this.http.get<{ settings: PlatformSetting[] }>(`${environment.apiUrl}/admin/settings`);
  }

  updateSettings(settings: Record<string, unknown>) {
    return this.http.put<{ settings: PlatformSetting[] }>(`${environment.apiUrl}/admin/settings`, { settings });
  }

  notifications() {
    return this.http.get<{
      notifications: AppNotification[];
      unread_count: number;
      meta: Paginated<unknown>['meta'];
    }>(`${environment.apiUrl}/notifications`, { params: new HttpParams().set('per_page', '100') });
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
