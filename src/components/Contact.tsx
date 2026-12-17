import { FormEvent, useState } from 'react';

const ERROR = 'Please add your name, organization and a valid work email.';

export function Contact() {
  const [note, setNote] = useState<{ text: string; error: boolean }>({ text: '', error: false });

  // Static form: it validates, but never sends anything and never claims to.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setNote({ text: ERROR, error: true });
      return;
    }
    const firstName = String(new FormData(form).get('fullname')).split(' ')[0];
    setNote({
      text: `Thank you, ${firstName}. This demo form is not connected yet, so nothing was sent. Please email info@crystalclearone.net.`,
      error: false,
    });
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap cgrid">
        <div>
          <span className="eyebrow rv">Let's talk</span>
          <h2 className="rv" data-d="1" style={{ marginTop: '16px' }}>Let's discuss your <span className="serif" style={{ color: '#7FE3DE' }}>practice needs.</span></h2>
          <p className="rv" data-d="2" style={{ marginTop: '18px' }}>Request a complimentary revenue cycle consultation and a free 50-chart audit. Our team is available 24×7.</p>
          <div className="cinfo rv" data-d="3">
            <div><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg></i><span>+1 (XXX) XXX-XXXX</span></div>
            <div><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg></i><span>info@crystalclearone.net</span></div>
            <div><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></svg></i><span>www.crystalclearone.net</span></div>
            <div><i><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg></i><span>United States (Client Services) · India (Delivery Operations)</span></div>
          </div>
        </div>
        <form id="leadForm" className="rv" data-d="1" noValidate onSubmit={onSubmit}>
          <h3>Book a consultation</h3>
          <div className="r2">
            <label htmlFor="f-name">Full name<input id="f-name" name="fullname" autoComplete="name" placeholder="Dr. Jane Smith" required /></label>
            <label htmlFor="f-org">Organization<input id="f-org" name="org" placeholder="Hospital, clinic or practice" required /></label>
          </div>
          <div className="r2">
            <label htmlFor="f-email">Work email<input id="f-email" name="email" type="email" autoComplete="email" placeholder="jane@practice.org" required /></label>
            <label htmlFor="f-phone">Phone (optional)<input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" /></label>
          </div>
          <label htmlFor="f-type">I'm interested in
            <select id="f-type" name="type"><option>Free 50-chart coding audit</option><option>Medical coding</option><option>Medical billing & AR</option><option>Denial management</option><option>Coding audits & QA</option><option>End-to-end revenue cycle management</option></select>
          </label>
          <label htmlFor="f-msg">Tell us about your volume or project<textarea id="f-msg" name="message" rows={3} placeholder="e.g. 4,000 outpatient charts a month, orthopedics and radiology"></textarea></label>
          <button className="btn btn-teal" type="submit" style={{ justifyContent: 'center' }}>Request my consultation <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
          <p className="fnote" id="fnote" role="status" style={note.error ? { color: '#B53B30' } : undefined}>{note.text}</p>
        </form>
      </div>
      <div className="waves" aria-hidden="true">
        <svg className="back" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0 80 C320 160 520 30 840 110 C1120 180 1320 80 1440 100 L1440 220 L0 220 Z" fill="url(#contactWaveSoft)" />
          <defs><linearGradient id="contactWaveSoft" x1="0" x2="1"><stop offset="0" stopColor="#0F8B8D" stopOpacity=".25" /><stop offset="1" stopColor="#1BB3B0" stopOpacity=".35" /></linearGradient></defs>
        </svg>
        <svg className="back" viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0 130 C360 60 620 190 980 120 C1240 70 1380 150 1440 140 L1440 220 L0 220 Z" fill="url(#contactWave)" opacity=".75" />
          <defs><linearGradient id="contactWave" x1="0" x2="1"><stop offset="0" stopColor="#0F8B8D" stopOpacity=".8" /><stop offset=".5" stopColor="#1BB3B0" stopOpacity=".95" /><stop offset="1" stopColor="#38E8E4" stopOpacity=".85" /></linearGradient></defs>
        </svg>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0 165 C380 120 720 205 1100 150 C1280 125 1380 165 1440 160 L1440 220 L0 220 Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
}
