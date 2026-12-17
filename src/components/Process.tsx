export function Process() {
  return (
    <section className="sec process" id="process">
      <div className="wrap proc">
        <div className="proc-side">
          <span className="eyebrow">How we work</span>
          <h2 style={{ marginTop: '16px' }}>From patient chart to <span className="serif">clean claim</span> in five steps.</h2>
          <p className="lede" style={{ marginTop: '22px' }}>Every chart is coded by a certified coder matched to its specialty, and a senior auditor checks every batch before it goes back to you.</p>
          <div className="big-n" id="bigN">01</div>
          <div className="meter"><i></i></div>
          <div className="proc-now" id="procNow">Step 1 of 5 · Secure intake</div>
        </div>
        <div className="steps" id="steps">
          <span className="rail-fill"></span>
          <div className="step active" data-n="01" data-name="Secure intake"><h3>Secure intake</h3><p>We connect to your EHR or document system through VPN, SFTP or read-only access under a signed Business Associate Agreement. No PHI ever touches personal devices.</p><div className="meta">IMS · eClinicalWorks · Epic · Allscripts · MD Office Manager · Practice Fusion</div></div>
          <div className="step" data-n="02" data-name="Chart abstraction"><h3>Specialty routing & chart abstraction</h3><p>Each chart goes to a coder who knows the specialty. They abstract diagnoses and procedures and note missing details such as laterality, acuity or stage.</p><div className="meta">Specialty-matched coders · documentation gap checks</div></div>
          <div className="step" data-n="03" data-name="Code assignment"><h3>Code assignment & validation</h3><p>Codes are assigned and checked against official guidelines, E/M 2027 rules, NCCI edits and payer policy. Physician queries go out when the record is unclear.</p><div className="meta">CPC · CCS · CRC · CIC credentialed coders</div></div>
          <div className="step" data-n="04" data-name="QA audit"><h3>Second-level QA audit</h3><p>Senior auditors review a statistical sample of each batch, and 100% of charts for new coders and new specialties. Findings go straight into coder training.</p><div className="meta">Accuracy scored per coder, per specialty</div></div>
          <div className="step" data-n="05" data-name="Delivery &amp; reporting"><h3>Delivery & transparent reporting</h3><p>Coded charts return to your billing system on schedule, with dashboards for productivity, accuracy, DNFB, denials and documentation gaps by provider.</p><div className="meta">Daily status · weekly accuracy · monthly insights</div></div>
        </div>
      </div>
    </section>
  );
}
