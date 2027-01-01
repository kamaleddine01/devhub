import { to } from '../../lib/router.js';
export default function Logo({ asLink = true }) {
  const inner = (
    <>
      <span className="logo-mark" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 7 3 12l5 5M16 7l5 5-5 5" />
        </svg>
      </span>
      <span className="logo-text">DEV<span>HUB</span></span>
    </>
  );
  return asLink ? <a href={to('#accueil')} className="logo" aria-label="DEVHUB — accueil">{inner}</a> : <span className="logo">{inner}</span>;
}
