import React, { useState } from 'react';
import './styles.scss';
// Для отправки email используем emailjs (https://www.emailjs.com/)
import emailjs from '@emailjs/browser';

const socials = [
  { href: 'https://linkedin.com/', icon: 'icon-linkedin', label: 'LinkedIn' },
  { href: 'https://t.me/', icon: 'icon-telegram', label: 'Telegram' },
  { href: 'https://facebook.com/', icon: 'icon-facebook', label: 'Facebook' },
  { href: 'https://wa.me/', icon: 'icon-whatsapp', label: 'WhatsApp' },
];

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    try {
      // Используем реальные значения пользователя
      const serviceId = 'service_x211fx9';
      const templateId = 'template_kpey8g7';
      const publicKey = '21_2i7hjXzvlHY5qp';
      await emailjs.send(serviceId, templateId, {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      }, publicKey);
      setStatus('Thank you for your message! I will contact you soon.');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('Sorry, something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-card">
        <div className="contact-title">Contactez-moi</div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            className="contact-input"
            type="text"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="contact-input"
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            className="contact-textarea"
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            required
          />
          <button className="contact-btn" type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send'}
          </button>
          {status && <div className="contact-status">{status}</div>}
        </form>
        <div className="contact-socials">
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              className={`contact-social ${s.icon}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Contact;