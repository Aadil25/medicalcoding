import { useRef } from 'react';
import { useCodingDemo } from '../hooks/useCodingDemo';

export function CodingDemo() {
  const board = useRef<HTMLDivElement>(null);
  const { step, run } = useCodingDemo(board);
  const on = (base: string, s: number) => (step !== null && s <= step ? `${base} on` : base);

  let status = 'Waiting…';
  let meta = '0 of 6 findings';
  if (step !== null) {
    status = step >= 6 ? 'Coding complete' : `Coder reviewing… ${Math.round((step / 6) * 100)}%`;
    meta = `${step} of 6 findings · ${step >= 6 ? '1 provider query · ready for QA audit' : 'coding in progress'}`;
  }

  return (
    <section className="sec demo" id="demo">
      <div className="wrap">
        <div className="head">
          <div className="rv"><span className="eyebrow">Coding in action</span><h2>See how our coders turn a note <span className="serif">into a clean claim.</span></h2></div>
          <p className="lede rv" data-d="1">A certified coder reads the note, marks the clinical evidence, assigns each code and flags what the documentation is missing, before a QA auditor signs off.</p>
        </div>
        <div ref={board} className="board rv-s" id="board">
          <div className="note">
            <div className="bar"><span>PROGRESS NOTE · OFFICE VISIT · SAMPLE</span><span id="dStatus">{status}</span></div>
            <p className="note-text">62-year-old male, <span className={on('hl', 5)} data-s="5">established patient</span>, seen for follow-up of <span className={on('hl', 1)} data-s="1">type 2 diabetes mellitus with diabetic chronic kidney disease</span>. Latest eGFR 52, consistent with <span className={on('hl', 2)} data-s="2">CKD stage 3a</span>. History of <span className={on('hl', 3)} data-s="3">hypertension</span>, BP 142/88 today; lisinopril dose increased. Continues <span className={on('hl', 4)} data-s="4">insulin glargine</span> nightly; A1c 8.1%, up from 7.6%. Reviewed labs, adjusted two prescription medications, discussed renal referral. <span className={on('hl', 5)} data-s="5">Medical decision making: moderate.</span> <span className={on('hl warn', 6)} data-s="6">Diabetic retinopathy mentioned in history without status or laterality.</span></p>
            <p className="disc">Sample note written for demonstration. Contains no real patient data.</p>
          </div>
          <div className="codes">
            <h3><span>Assigned codes</span><span style={{ fontFamily: 'var(--font-mono)', fontSize: '.74rem', color: '#A9C2D3' }}>ICD-10-CM · CPT®</span></h3>
            <div className="clist">
              <div className={on('ci', 1)} data-s="1"><code>E11.22</code><span>Type 2 DM with diabetic chronic kidney disease</span><em>HCC 37</em></div>
              <div className={on('ci', 2)} data-s="2"><code>N18.31</code><span>Chronic kidney disease, stage 3a</span><em>HCC 329</em></div>
              <div className={on('ci', 3)} data-s="3"><code>I12.9</code><span>Hypertensive CKD, stage 1–4 (HTN + CKD presumed linked)</span><em>Guideline</em></div>
              <div className={on('ci', 4)} data-s="4"><code>Z79.4</code><span>Long-term (current) use of insulin</span><em>Status</em></div>
              <div className={on('ci', 5)} data-s="5"><code>99214</code><span>Office visit, established patient, moderate MDM</span><em>E/M</em></div>
              <div className={on('ci flag', 6)} data-s="6"><code>QUERY</code><span>Ask provider: retinopathy type, severity and eye</span><em>CDI</em></div>
            </div>
            <div className="cfoot"><span id="dMeta">{meta}</span><button className="replay" id="replay" type="button" onClick={run}>Replay demo</button></div>
          </div>
        </div>
      </div>
    </section>
  );
}
