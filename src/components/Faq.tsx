export function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}><span className="eyebrow rv">FAQ</span><h2 className="rv" data-d="1" style={{ marginTop: '16px' }}>Questions US providers ask us</h2></div>
        <div className="faq">
          <details className="rv"><summary>Do you sign a Business Associate Agreement?</summary><p>Yes. We sign a BAA before any access to protected health information, and our security controls are documented and available for your compliance team to review.</p></details>
          <details className="rv"><summary>What coding accuracy do you guarantee?</summary><p>We maintain 98.5% coding accuracy, measured through second-level QA audits on every batch and reported to you each month by coder and specialty.</p></details>
          <details className="rv"><summary>Do you offer 24×7 support?</summary><p>Yes. Our team is available 24×7, so urgent questions, backlogs and turnaround requests are handled on your schedule, including nights and weekends.</p></details>
          <details className="rv"><summary>Which EHR systems do you work with?</summary><p>Our coders work directly inside your EHR through secure remote access that you control. We currently work with:</p><ul className="ehr-list"><li>IMS</li><li>eClinicalWorks</li><li>Epic</li><li>Allscripts</li><li>MD Office Manager</li><li>Practice Fusion</li></ul></details>
          <details className="rv"><summary>How does the complimentary chart audit work?</summary><p>You share 50 charts under a BAA or in de-identified form. We code and audit them, then send a report on accuracy, missed revenue, denial risk and documentation gaps. There is no obligation.</p></details>
          <details className="rv"><summary>How quickly can a team start?</summary><p>A pilot team can usually begin within two to three weeks of signing, once system access and specialty onboarding are complete.</p></details>
        </div>
      </div>
    </section>
  );
}
