import { useEffect, useRef, useState } from 'react';
import { Send, LoaderCircle, CircleCheck, CircleAlert, TriangleAlert, RotateCcw } from 'lucide-react';
import { validateContact, sendContactMessage, isContactConfigured, FORMSPREE_ENDPOINT } from '../../lib/contact.js';
import { takePendingOpen } from '../../lib/search.js';

const EMPTY = { name: '', email: '', subject: '', message: '', credit: '', _gotcha: '' };
const MAX = { name: 80, email: 120, subject: 120, message: 3000 };

export default function ContactForm() {
  const [v, setV] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState(null);
  const formRef = useRef(null);
  const configured = isContactConfigured();

  useEffect(() => {
    const subject = takePendingOpen('contactSubject');
    if (subject) setV((x) => ({ ...x, subject }));
  }, []);

  const errors = validateContact(v);
  const show = (k) => touched[k] && errors[k];
  const set = (k) => (e) => setV((x) => ({ ...x, [k]: e.target.value.slice(0, MAX[k] ?? 500) }));
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errors).length) {
      const first = ['name', 'email', 'subject', 'message'].find((k) => errors[k]);
      formRef.current?.querySelector(`#c-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    setError(null);
    try {
      await sendContactMessage(v);
      setStatus('success');
    } catch (err) {
      setError(err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="card contact-card contact-success" role="status">
        <span className="success-icon"><CircleCheck /></span>
        <h3>Message envoyé</h3>
        <p className="muted">Merci {v.name.trim().split(' ')[0]} ! Votre message a bien été transmis. Vous recevrez une réponse à l’adresse <b>{v.email.trim()}</b>.</p>
        <button className="btn" onClick={() => { setV(EMPTY); setTouched({}); setStatus('idle'); }}><RotateCcw />Envoyer un autre message</button>
      </div>
    );
  }

  const fieldProps = (k) => ({ id: 'c-' + k, name: k, value: v[k], onChange: set(k), onBlur: blur(k), 'aria-invalid': show(k) ? 'true' : undefined, 'aria-describedby': show(k) ? 'c-' + k + '-err' : undefined, maxLength: MAX[k] });
  const Err = ({ k }) => (show(k) ? <span className="field-error" id={'c-' + k + '-err'}><CircleAlert />{errors[k]}</span> : null);

  return (
    <form ref={formRef} className="card contact-card" action={FORMSPREE_ENDPOINT || undefined} method="POST" onSubmit={submit} noValidate aria-busy={status === 'sending'}>
      {!configured && (
        <div className="form-alert form-alert-warn" role="note">
          <TriangleAlert />
          <span><b>Envoi pas encore activé.</b> Le formulaire fonctionne (vérification des champs), mais il n’est pas encore relié à une adresse e-mail : aucun message ne peut être transmis pour l’instant.</span>
        </div>
      )}
      <div className="form-grid">
        <div className="field">
          <label className="label" htmlFor="c-name">Nom complet <span className="req" aria-hidden="true">*</span></label>
          <input className="input" autoComplete="name" placeholder="Prénom Nom" required {...fieldProps('name')} />
          <Err k="name" />
        </div>
        <div className="field">
          <label className="label" htmlFor="c-email">Adresse e-mail <span className="req" aria-hidden="true">*</span></label>
          <input className="input" type="email" autoComplete="email" inputMode="email" placeholder="vous@exemple.com" required {...fieldProps('email')} />
          <Err k="email" />
        </div>
      </div>
      <div className="field">
        <label className="label" htmlFor="c-subject">Objet du message <span className="req" aria-hidden="true">*</span></label>
        <input className="input" placeholder="Ex. : Proposition d’un cours de Python" required {...fieldProps('subject')} />
        <Err k="subject" />
      </div>
      <div className="field">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <label className="label" htmlFor="c-message">Message <span className="req" aria-hidden="true">*</span></label>
          <span className="tiny faint">{v.message.length}/{MAX.message}</span>
        </div>
        <textarea className="input" rows={6} placeholder="Votre message…" required {...fieldProps('message')} />
        <Err k="message" />
      </div>
      <div className="field">
        <label className="label" htmlFor="c-credit">Nom à afficher si vous proposez une ressource <span className="tiny faint">(facultatif)</span></label>
        <input className="input" id="c-credit" name="credit" placeholder="Ex. : Sara E. — Groupe 103" maxLength={60} value={v.credit} onChange={set('credit')} />
        <span className="tiny faint">Si votre document est publié, il portera la mention « Proposé par … ».</span>
      </div>
      {/* Piège anti-robots Formspree : invisible pour les humains */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="c-gotcha">Ne pas remplir</label>
        <input id="c-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" value={v._gotcha} onChange={set('_gotcha')} />
      </div>

      {status === 'error' && error && (
        <div className="form-alert form-alert-error" role="alert">
          <CircleAlert />
          <span><b>Le message n’a pas été envoyé.</b> {error.message}</span>
        </div>
      )}

      <div className="form-foot">
        <p className="tiny faint">Les champs marqués * sont obligatoires. Vos coordonnées servent uniquement à vous répondre.</p>
        <button className="btn btn-primary btn-lg" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? <LoaderCircle className="spin" /> : <Send />}
          {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
        </button>
      </div>
    </form>
  );
}
