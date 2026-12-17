export function Services() {
  return (
    <section className="sec services" id="services">
      <div className="wrap">
        <div className="head">
          <div className="rv"><span className="eyebrow">Our healthcare services</span><h2>End-to-end revenue cycle support, <span className="serif">built around your practice.</span></h2></div>
          <p className="lede rv" data-d="1">Start with one service or hand us the whole cycle. Every engagement follows official ICD-10 guidelines, AMA CPT rules, CMS policy and your payers' requirements.</p>
        </div>
        <div className="stack" id="stack">
          <article className="scard">
            <div>
              <span className="num">01 / MEDICAL CODING</span>
              <h3>Medical coding</h3>
              <p>Accurate ICD-10-CM, ICD-10-PCS, CPT and HCPCS coding for inpatient, outpatient, emergency and professional services, with E/M leveling and specialty expertise.</p>
              <ul><li>Inpatient DRG assignment with CC/MCC capture</li><li>E/M leveling by medical decision making or time</li><li>E/M 2027 guidelines applied for professional services</li></ul>
              <div className="chips"><span>ICD-10-CM</span><span>CPT®</span><span>HCPCS</span><span>E/M 2027</span><span>MS-DRG</span></div>
            </div>
            <div className="vis">
              <div className="vhead"><span>ENCOUNTER #A-20417</span><span>Coded · QA passed · 98.5%</span></div>
              <div className="vrow"><span>Type 2 diabetes with diabetic CKD</span><code>E11.22</code></div>
              <div className="vrow"><span>Chronic kidney disease, stage 3a</span><code>N18.31</code></div>
              <div className="vrow"><span>Hypertensive CKD</span><code>I12.9</code></div>
              <div className="vrow"><span>Office visit, established, moderate MDM</span><code>99214</code></div>
            </div>
          </article>

          <article className="scard dark">
            <div>
              <span className="num">02 / MEDICAL BILLING</span>
              <h3>Medical billing</h3>
              <p>Charge entry, claim scrubbing and submission, payment posting and reconciliation, handled by a team that knows US payer rules.</p>
              <ul><li>Charge entry and claim scrubbing before submission</li><li>Electronic claims to Medicare, Medicaid and commercial payers</li><li>ERA/EOB payment posting and reconciliation</li></ul>
            </div>
            <div className="vis">
              <div className="vhead"><span>CLAIM LIFECYCLE</span><span>Avg. 2 days to submit</span></div>
              <div className="flow"><span style={{ background: '#123D5F', color: '#fff', boxShadow: 'none' }}>Charge</span><i></i><span style={{ background: '#123D5F', color: '#fff', boxShadow: 'none' }}>Scrub</span><i></i><span style={{ background: '#123D5F', color: '#fff', boxShadow: 'none' }}>Submit</span><i></i><span style={{ background: 'var(--teal)', color: '#fff', boxShadow: 'none' }}>Paid</span></div>
              <div className="vrow"><span>Claim #CL-88412 · Medicare</span><span className="pill ok">Accepted</span></div>
              <div className="vrow"><span>Claim #CL-88413 · BCBS</span><span className="pill ok">Paid</span></div>
              <div className="vrow"><span>Claim #CL-88414 · Aetna</span><span className="pill warn">In review</span></div>
            </div>
          </article>

          <article className="scard">
            <div>
              <span className="num">03 / DENIAL MANAGEMENT</span>
              <h3>Denial management</h3>
              <p>We analyze every coding-related denial, correct and resubmit claims, draft appeals and fix the root cause so the same denial does not come back.</p>
              <ul><li>Root-cause analysis by CARC/RARC code</li><li>Corrected claims and appeal letters</li><li>Monthly prevention report for your team</li></ul>
            </div>
            <div className="vis">
              <div className="vhead"><span>TOP DENIAL REASONS · SAMPLE</span><span>Last 90 days</span></div>
              <div className="vrow"><span>CO-16 · Missing information</span><span className="pill bad">Fix at intake</span></div>
              <div className="vrow"><span>CO-97 · Bundled service</span><span className="pill warn">NCCI review</span></div>
              <div className="vrow"><span>CO-11 · Dx inconsistent with procedure</span><span className="pill warn">Coder education</span></div>
              <div className="vrow"><span>CO-197 · Prior auth absent</span><span className="pill">Workflow fix</span></div>
            </div>
          </article>

          <article className="scard dark">
            <div>
              <span className="num">04 / ACCOUNTS RECEIVABLE</span>
              <h3>Accounts receivable (AR)</h3>
              <p>Outstanding claims tracked and followed up with insurers, prioritized by value and age, so cash comes in faster and less of it ages out.</p>
              <ul><li>Aging buckets worked by dollar value</li><li>Payer follow-up by phone and portal</li><li>Underpayment identification</li></ul>
            </div>
            <div className="vis">
              <div className="vhead"><span>AR AGING · SAMPLE PRACTICE</span><span>% of balance</span></div>
              <div className="bars" style={{ marginTop: '14px' }}><div style={{ height: '92%' }}><span>48%</span></div><div style={{ height: '52%' }}><span>24%</span></div><div style={{ height: '30%' }}><span>14%</span></div><div style={{ height: '18%' }}><span>8%</span></div><div style={{ height: '12%' }}><span>6%</span></div></div>
              <div className="bars-x" style={{ color: '#9FB7C8' }}><span>0–30</span><span>31–60</span><span>61–90</span><span>91–120</span><span>120+</span></div>
            </div>
          </article>

          <article className="scard">
            <div>
              <span className="num">05 / CODING AUDITS & QA</span>
              <h3>Coding audits & QA</h3>
              <p>Independent pre-bill and retrospective audits, accuracy scoring by coder and specialty, and documentation feedback your providers can act on.</p>
              <ul><li>Pre-bill and retrospective audits</li><li>Risk adjustment (CMS-HCC V28) reviews</li><li>Provider documentation education</li></ul>
              <div className="chips"><span>CDI</span><span>HCC V28</span><span>RADV-ready</span></div>
            </div>
            <div className="vis">
              <div className="vhead"><span>AUDIT SCORECARD · SAMPLE</span><span>Batch 42</span></div>
              <div className="vrow"><span>Diagnosis coding accuracy</span><span className="pill ok">98.5%</span></div>
              <div className="vrow"><span>Procedure coding accuracy</span><span className="pill ok">98.5%</span></div>
              <div className="vrow"><span>Charts within 24-hour turnaround</span><span className="pill ok">100%</span></div>
              <div className="vrow"><span>Documentation queries raised</span><code>14</code></div>
            </div>
          </article>

          <article className="scard dark">
            <div>
              <span className="num">06 / REVENUE CYCLE MANAGEMENT</span>
              <h3>End-to-end revenue cycle management</h3>
              <p>One accountable partner across coding, billing, AR and reporting, with dashboards that show exactly where every dollar stands.</p>
              <ul><li>Eligibility to final payment, end to end</li><li>Initial denial rate held at 1.8%</li><li>Monthly review with your leadership</li></ul>
            </div>
            <div className="vis">
              <div className="vhead"><span>RCM SNAPSHOT · SAMPLE</span><span>This month</span></div>
              <div className="vrow"><span>Clean-claim rate</span><code>98.2%</code></div>
              <div className="vrow"><span>Days in AR</span><code>34</code></div>
              <div className="vrow"><span>Initial denial rate</span><code>1.8%</code></div>
              <div className="vrow"><span>Coding accuracy</span><code>98.5%</code></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
