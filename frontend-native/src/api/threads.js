// Messagerie et pièces jointes d'une demande (client et artisan).
import { http } from './client.js';

export const threadApi = {
  messages: (role, id, options) => http.get(`/${role}/requests/${id}/messages`, options),
  send(role, id, text, attachment) {
    const body = new FormData();
    if (text.trim()) body.append('body', text.trim());
    if (attachment) {
      // Laravel refuse les types avec paramètres (audio/webm;codecs=opus).
      const type = (attachment.type || '').split(';')[0];
      const file = type && type !== attachment.type ? new File([attachment], attachment.name || 'piece-jointe', { type }) : attachment;
      body.append('attachment', file, file.name || 'piece-jointe');
    }
    return http.post(`/${role}/requests/${id}/messages`, body);
  },
  voice: (role, id, options) => http.get(`/${role}/requests/${id}/voice`, { ...options, responseType: 'blob' }),
  attachment: (role, id, message, options) => http.get(`/${role}/requests/${id}/messages/${message}/attachment`, { ...options, responseType: 'blob' }),
};
