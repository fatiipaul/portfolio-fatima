'use client';
import { FormEvent, useState } from 'react';
import { Send } from 'lucide-react';
type Status = { kind: 'success' | 'error'; message: string } | null;
export default function ContactForm() {
  const [status, setStatus] = useState<Status>(null);
  const [loading, setLoading] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus(null); setLoading(true);
    const form = e.currentTarget; const data = new FormData(form);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: data.get('name'), email: data.get('email'), message: data.get('message') }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'No se pudo procesar el mensaje.');
      setStatus({ kind: 'success', message: json.message }); form.reset();
    } catch (err) { setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Ocurrió un error.' }); }
    finally { setLoading(false); }
  }
  return <form className="contact-form" onSubmit={submit}><div className="form-title">Enviame un mensaje</div><label>Nombre<input name="name" required minLength={2} maxLength={80} placeholder="Tu nombre"/></label><label>Correo electrónico<input name="email" type="email" required maxLength={254} placeholder="tu@correo.com"/></label><label>Mensaje<textarea name="message" required minLength={10} maxLength={2000} rows={4} placeholder="¿En qué te gustaría conectar?"/></label><button type="submit" disabled={loading}>{loading ? 'Enviando...' : 'Enviar mensaje'} <Send size={16}/></button>{status&&<p className={`form-status ${status.kind}`} role="status">{status.message}</p>}<small>El formulario valida y procesa la solicitud mediante una API REST.</small></form>;
}
