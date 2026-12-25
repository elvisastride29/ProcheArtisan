import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UnreadNotificationsService {
  readonly count = signal(0);

  constructor(private readonly http: HttpClient) {}

  refresh(): void {
    this.http.get<{ unread_count: number }>(`${environment.apiUrl}/notifications/unread-count`).subscribe({
      next: (res) => this.count.set(res.unread_count ?? 0),
      error: () => this.count.set(0),
    });
  }

  set(value: number): void {
    this.count.set(Math.max(0, value));
  }
}
