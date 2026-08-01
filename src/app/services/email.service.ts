import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAILJS_SERVICE_ID = 'service_fa1jr25';
const EMAILJS_TEMPLATE_ID = 'template_wexiypq';
const EMAILJS_PUBLIC_KEY = 'ZfxzuaHPckoIxcEU8';
const CONTACT_TO_EMAIL = 'sb.e.hoveryusethmunoz@gmail.com';

@Injectable({ providedIn: 'root' })
export class EmailService {
  sendContactMessage(message: ContactMessage): Promise<void> {
    const params = {
      to_email: CONTACT_TO_EMAIL,
      from_name: message.name,
      reply_to: message.email,
      subject: message.subject,
      message: message.message,
      time: this.formatDateTime(new Date())
    };

    return emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, { publicKey: EMAILJS_PUBLIC_KEY })
      .then(() => undefined);
  }

  private formatDateTime(date: Date): string {
    const datePart = date.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
    const timePart = date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
    return `${datePart}, ${timePart}`;
  }
}
