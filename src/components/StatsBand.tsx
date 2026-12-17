import { HeartWave } from './HeartWave';
export function StatsBand() {
  return (
    <section className="stats-band">
      <svg className="swoosh" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true" data-speed="-0.15">
        <path d="M-50 420 C 300 300, 700 520, 1100 330 S 1450 200, 1500 240" stroke="#1BB3B0" strokeWidth="80" fill="none" opacity=".25" />
        <path d="M-50 500 C 380 400, 760 580, 1150 420 S 1450 320, 1500 340" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity=".25" />
      </svg>
      <div className="wrap stats">
        <div className="stat rv"><b><span data-count="98.5" data-dec="1">98.5</span><em>%</em></b><p>Coding accuracy, verified through two-level QA audits</p></div>
        <div className="stat rv" data-d="1"><b><span data-count="24">24</span><em>hr</em></b><p>Standard turnaround for outpatient charts</p></div>
        <div className="stat rv" data-d="2"><b><span data-count="30">30</span><em>+</em></b><p>Specialties supported by certified coders</p></div>
        <div className="stat rv" data-d="3"><b><span data-count="24">24</span><em>×7</em></b><p>Support for your team, every day of the year</p></div>
      </div>
      <HeartWave />
    </section>
  );
}
