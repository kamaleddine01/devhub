// Envoi du formulaire de contact via Formspree (https://formspree.io).
// L'adresse du formulaire est lue dans la variable d'environnement
// VITE_FORMSPREE_ENDPOINT (fichier .env.local, voir .env.example).
// Aucun secret n'est nécessaire : l'identifiant d'un formulaire Formspree est public par nature.

export const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim();
export const isContactConfigured = () => /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+\/?$/.test(FORMSPREE_ENDPOINT);

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Indiquez votre nom complet.';
  else if (v.name.trim().length < 2) e.name = 'Le nom est trop court.';
  if (!v.email.trim()) e.email = 'Indiquez votre adresse e-mail.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Cette adresse e-mail n’est pas valide (exemple : prenom.nom@gmail.com).';
  if (!v.subject.trim()) e.subject = 'Indiquez l’objet de votre message.';
  else if (v.subject.trim().length < 3) e.subject = 'L’objet est trop court.';
  if (!v.message.trim()) e.message = 'Écrivez votre message.';
  else if (v.message.trim().length < 10) e.message = 'Votre message doit contenir au moins 10 caractères.';
  return e;
}

export class ContactError extends Error {
  constructor(kind, message) { super(message); this.kind = kind; }
}

// Renvoie seulement si Formspree confirme la réception (réponse HTTP 2xx).
export async function sendContactMessage(values, { timeout = 15000 } = {}) {
  if (!isContactConfigured()) {
    throw new ContactError('config', 'L’envoi de messages n’est pas encore activé sur ce site (adresse Formspree non configurée).');
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  let res;
  try {
    res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),           // utilisé par Formspree comme adresse de réponse
        subject: `[DEVHUB] ${values.subject.trim()}`,
        message: values.message.trim(),
        ...(values.credit?.trim() ? { credit: values.credit.trim() } : {}),
        _gotcha: values._gotcha || '',        // piège anti-robots : doit rester vide
      }),
      signal: ctrl.signal,
    });
  } catch (err) {
    throw new ContactError('network', err.name === 'AbortError'
      ? 'Le service d’envoi ne répond pas. Réessayez dans un instant.'
      : 'Impossible de joindre le service d’envoi. Vérifiez votre connexion Internet et réessayez.');
  } finally {
    clearTimeout(timer);
  }
  let data = null;
  try { data = await res.json(); } catch { /* réponse non JSON */ }
  if (!res.ok) {
    const details = data?.errors?.map((x) => (x.field ? `${x.field} — ${x.message}` : x.message)).filter(Boolean).join(' ; ');
    const msg = details ? `Le service d’envoi a signalé un problème (${details}).` : `Le service d’envoi a refusé le message (erreur ${res.status}).`;
    throw new ContactError('server', msg);
  }
  return data;
}
