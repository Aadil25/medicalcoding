import { useRef } from 'react';
import { useSecurityShield } from '../hooks/useSecurityShield';

export function Compliance() {
  const shield = useRef<HTMLDivElement>(null);
  useSecurityShield(shield);

  return (
    <section className="sec comp" id="compliance">
      <div className="wrap comp-grid">
        <div ref={shield} className="shield" id="shield" aria-hidden="true">
          <canvas id="shieldCv"></canvas>
          <div className="pulse"></div><div className="pulse p2"></div><div className="pulse p3"></div>
          <div className="radar"></div>
          <div className="core">
            <svg width="104" height="104" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path className="sh-out" pathLength="100" d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path className="sh-chk" pathLength="100" d="M8.5 12l2.5 2.5 4.5-5" /></svg>
            <span className="core-label">PHI PROTECTED</span>
          </div>
          <span className="orb"><i></i>HIPAA</span><span className="orb"><i></i>BAA</span><span className="orb"><i></i>AES-256</span><span className="orb"><i></i>MFA</span><span className="orb"><i></i>Audit logs</span>
          <div className="shield-status"><i></i><span id="shStatus">Encryption: AES-256 active</span></div>
        </div>
        <div>
          <span className="eyebrow rv">Security & compliance</span>
          <h2 className="rv" data-d="1" style={{ marginTop: '16px' }}>Your patients' data, <span className="serif">protected at every step.</span></h2>
          <div className="clist2">
            <div className="citem rv-l"><span className="t">✓</span><div><b>HIPAA-compliant operations</b><span>Privacy and Security Rule safeguards, annual workforce training and a signed BAA with every client.</span></div></div>
            <div className="citem rv-l" data-d="1"><span className="t">✓</span><div><b>Secure delivery center</b><span>Access-controlled floors, no personal devices, USB and printing disabled, monitored sessions.</span></div></div>
            <div className="citem rv-l" data-d="2"><span className="t">✓</span><div><b>Encryption and least-privilege access</b><span>Data encrypted in transit and at rest, multi-factor authentication, role-based access and full audit trails.</span></div></div>
            <div className="citem rv-l" data-d="3"><span className="t">✓</span><div><b>24×7 security monitoring</b><span>Systems and user access are monitored around the clock, with documented incident response procedures.</span></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
