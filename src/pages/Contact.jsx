import Breadcrumbs from '../components/layout/Breadcrumbs.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import { ContactAside } from './Home.jsx';

export default function Contact() {
  return (
    <div className="page">
      <header className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Accueil', href: '#accueil' }, { label: 'Contact' }]} />
          <h1>Contact</h1>
          <p className="page-hero-lead">Proposer un document, signaler une erreur ou poser une question.</p>
        </div>
      </header>
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container contact-grid">
          <ContactAside />
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
