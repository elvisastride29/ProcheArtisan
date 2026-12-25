import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { RequestMessage } from '../models';

export type RequestParty = 'client' | 'artisan' | 'admin';

@Injectable({ providedIn: 'root' })
export class RequestThreadApiService {
  constructor(private readonly http: HttpClient) {}

  messages(role: Exclude<RequestParty, 'admin'>, requestId: number) {
    return this.http.get<{ messages: RequestMessage[] }>(`${this.base(role, requestId)}/messages`);
  }

  send(role: Exclude<RequestParty, 'admin'>, requestId: number, body: string, attachment?: File | null) {
    const data = new FormData();
    if (body.trim()) {
      data.append('body', body.trim());
    }
    if (attachment) {
      const type = (attachment.type || '').split(';')[0];
      const named = type && type !== attachment.type
        ? new File([attachment], attachment.name || 'piece-jointe', { type })
        : attachment;
      data.append('attachment', named, named.name || 'piece-jointe');
    }
    return this.http.post<{ message: RequestMessage }>(`${this.base(role, requestId)}/messages`, data);
  }

  voiceBlob(role: RequestParty, requestId: number) {
    return this.http.get(`${this.base(role, requestId)}/voice`, { responseType: 'blob' });
  }

  attachmentBlob(role: Exclude<RequestParty, 'admin'>, requestId: number, messageId: number) {
    return this.http.get(`${this.base(role, requestId)}/messages/${messageId}/attachment`, {
      responseType: 'blob',
    });
  }

  private base(role: RequestParty, requestId: number): string {
    return `${environment.apiUrl}/${role}/requests/${requestId}`;
  }
}
