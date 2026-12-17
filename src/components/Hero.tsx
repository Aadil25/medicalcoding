import { useRef } from 'react';
import { useMiniEcg } from '../hooks/useMiniEcg';
import { useParticles } from '../hooks/useParticles';

export function Hero() {
  const particles = useRef<HTMLCanvasElement>(null);
  const ecg = useRef<HTMLCanvasElement>(null);
  useParticles(particles);
  useMiniEcg(ecg);

  return (
    <section className="hero" id="hero">
      <canvas ref={particles} id="particles" aria-hidden="true"></canvas>
      <div className="wrap hero-grid">
        <div className="hero-copy" data-speed="0.12">
          <span className="eyebrow load l1">Healthcare revenue solutions for US providers</span>
          <h1 className="load l2">Simplify your medical coding & billing, <span className="serif">with clarity.</span></h1>
          <p className="lede load l3">Professional, reliable and cost-efficient revenue cycle support for hospitals, clinics and physician practices. Certified coders, a two-level quality process and 24×7 support mean your claims go out clean and your team gets time back.</p>
          <div className="hero-ctas load l4">
            <a href="#contact" className="btn btn-teal">Book a Consultation <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            <a href="#services" className="btn btn-line">Our Services</a>
          </div>
          <div className="hero-trust load l5">
            <div className="avatars" aria-hidden="true"><span>CPC</span><span>CCS</span><span>CRC</span></div>
            <p><b>98.5% coding accuracy · 24×7 support</b><br />US client services · India delivery operations</p>
          </div>
        </div>

        <div className="collage" aria-hidden="true">
          <div className="ring-deco"></div>
          <div className="arch" data-speed="-0.06"><img src="/images/doctor-male.jpg" alt="" /></div>
          <div className="round" data-speed="0.1"><img src="/images/doctor-female.jpg" alt="" /></div>
          <div className="glass g1" data-speed="0.22" data-mouse="20"><small>ICD-10-CM</small><b>E11.22 · N18.31</b></div>
          <div className="glass g-white g2" data-speed="-0.18" data-mouse="-26"><small>Claim status</small><b><span className="check">✓</span>Clean claim</b></div>
          <div className="glass g3" data-speed="0.3" data-mouse="16"><small>Turnaround</small><b>{'<'} 24 hours</b></div>
          <div className="glass g4" data-speed="-0.1" data-mouse="-12"><small>Patient vitals · live</small><canvas ref={ecg} className="mini-ecg" id="ecg" width="150" height="40"></canvas></div>
        </div>
      </div>

      <div className="waves" aria-hidden="true">
        <svg className="back" viewBox="0 0 1440 220" preserveAspectRatio="none" data-speed="0.18" data-par="wave">
          <path d="M0 80 C320 160 520 30 840 110 C1120 180 1320 80 1440 100 L1440 220 L0 220 Z" fill="url(#heroWaveSoft)" />
          <defs><linearGradient id="heroWaveSoft" x1="0" x2="1"><stop offset="0" stopColor="#0F8B8D" stopOpacity=".25" /><stop offset="1" stopColor="#1BB3B0" stopOpacity=".35" /></linearGradient></defs>
        </svg>
        <svg className="back" viewBox="0 0 1440 220" preserveAspectRatio="none" data-speed="0.09" data-par="wave">
          <path d="M0 130 C360 60 620 190 980 120 C1240 70 1380 150 1440 140 L1440 220 L0 220 Z" fill="url(#heroWave)" opacity=".75" />
          <defs><linearGradient id="heroWave" x1="0" x2="1"><stop offset="0" stopColor="#0F8B8D" stopOpacity=".8" /><stop offset=".5" stopColor="#1BB3B0" stopOpacity=".95" /><stop offset="1" stopColor="#38E8E4" stopOpacity=".85" /></linearGradient></defs>
        </svg>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none">
          <path d="M0 165 C380 120 720 205 1100 150 C1280 125 1380 165 1440 160 L1440 220 L0 220 Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
}
