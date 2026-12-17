import { HeartWave } from './HeartWave';
export function Specialties() {
  return (
    <section className="band" id="specialties">
      <div className="band-words" aria-hidden="true">
        <div style={{ top: '6%', left: '-8%' }} data-x="1">CARDIOLOGY · ONCOLOGY · RADIOLOGY</div>
        <div style={{ top: '40%', left: '-40%' }} data-x="-1">ORTHOPEDICS · EMERGENCY · SURGERY</div>
        <div style={{ top: '74%', left: '-15%' }} data-x="1">ANESTHESIA · PRIMARY CARE · LAB</div>
      </div>
      <div className="wrap">
        <span className="eyebrow rv">Specialties</span>
        <h2 className="rv" data-d="1" style={{ marginTop: '16px' }}>Coders matched to your specialty, <span className="serif" style={{ color: '#7FE3DE' }}>not just your volume.</span></h2>
        <div className="spec-grid">
          <div className="spec rv"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" /></svg><b>Cardiology</b><span>Cath lab, EP, echo, interventional</span></div>
          <div className="spec rv" data-d="1"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3l12 18M10 3l-4 6 4 6M14 9l4 6-4 6" /></svg><b>Orthopedics</b><span>Joint replacement, spine, fractures</span></div>
          <div className="spec rv" data-d="2"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="8" /></svg><b>Oncology</b><span>Chemotherapy and radiation oncology</span></div>
          <div className="spec rv" data-d="3"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v18M3 12h18" /></svg><b>Emergency medicine</b><span>Pro-fee and facility ED levels</span></div>
          <div className="spec rv"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="12" cy="12" r="4" /></svg><b>Radiology</b><span>Diagnostic and interventional</span></div>
          <div className="spec rv" data-d="1"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4" /></svg><b>Anesthesia</b><span>Base units, time and modifiers</span></div>
          <div className="spec rv" data-d="2"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg><b>Primary care</b><span>E/M, preventive and chronic care</span></div>
          <div className="spec rv" data-d="3"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14.5 4.5l5 5L9 20H4v-5z" /></svg><b>General surgery</b><span>Global periods and bundling</span></div>
        </div>
      </div>
      <HeartWave />
    </section>
  );
}
