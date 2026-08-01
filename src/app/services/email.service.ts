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
    if (
      EMAILJS_SERVICE_ID.startsWith('replace-with') ||
      EMAILJS_TEMPLATE_ID.startsWith('replace-with') ||
      EMAILJS_PUBLIC_KEY.startsWith('replace-with')
    ) {
      return Promise.reject(new Error('EmailJS is not configured'));
    }

    return emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: CONTACT_TO_EMAIL,
          from_name: message.name,
          reply_to: message.email,
          subject: message.subject,
          message: message.message
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      .then(() => undefined);
  }
}
