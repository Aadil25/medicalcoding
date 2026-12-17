import { useState } from 'react';

export function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav" id="nav">
      <div className="wrap">
        <a href="#top" className="brand" aria-label="Crystal Clear One.net LLC home">
          <svg width="62" height="31" aria-hidden="true" style={{ background: '#fff', borderRadius: '9px', padding: '3px 5px', boxSizing: 'content-box' }}><use href="#cc1" /></svg>
          <span className="brand-text"><b>CRYSTAL CLEAR</b><small>1.LLC</small></span>
        </a>
        <ul className={open ? 'nav-links open' : 'nav-links'} id="navLinks">
          <li><a href="#services" onClick={close}>Services</a></li>
          <li><a href="#process" onClick={close}>Process</a></li>
          <li><a href="#reporting" onClick={close}>Reporting</a></li>
          <li><a href="#coverage" onClick={close}>Coverage</a></li>
          <li><a href="#compliance" onClick={close}>Compliance</a></li>
          <li><a href="#faq" onClick={close}>FAQ</a></li>
        </ul>
        <a href="#contact" className="btn btn-teal">Book a Consultation <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
        <button className="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg></button>
      </div>
    </header>
  );
}
