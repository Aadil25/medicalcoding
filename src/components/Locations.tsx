import { HeartWave } from './HeartWave';
import { useClocks } from '../hooks/useClocks';

export function Locations() {
  const time = useClocks();
  // CSS can't stop an SVG <animate>, so leave it out when reduced motion is on.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="globe">
      <div className="wrap">
        <div style={{ textAlign: 'center' }}>
          <span className="eyebrow rv">Two locations, one team</span>
          <h2 className="rv" data-d="1" style={{ marginTop: '16px' }}>Working while you sleep, <span className="serif" style={{ color: '#7FE3DE' }}>ready when you wake.</span></h2>
        </div>
        <div className="loc-grid">
          <div className="loc rv-l"><small>Client services</small><h3>United States</h3><p>Account management, onboarding and consultations, with 24×7 support for urgent requests.</p><div className="clock" id="clkUS">{time.us}<span>ET</span></div></div>
          <svg className="link-line rv" viewBox="0 0 150 60" aria-hidden="true"><path d="M5 30 C 40 0, 110 60, 145 30" fill="none" stroke="#1BB3B0" strokeWidth="2" strokeDasharray="6 6">{!reduce && <animate attributeName="stroke-dashoffset" from="0" to="-48" dur="2s" repeatCount="indefinite" />}</path><circle cx="5" cy="30" r="5" fill="#1BB3B0" /><circle cx="145" cy="30" r="5" fill="#1BB3B0" /></svg>
          <div className="loc rv-l" data-d="2"><small>Delivery operations</small><h3>India</h3><p>Certified coders, billers and QA auditors working 24×7, delivering overnight for your next business day.</p><div className="clock" id="clkIN">{time.india}<span>IST</span></div></div>
        </div>
      </div>
      <HeartWave />
    </section>
  );
}
