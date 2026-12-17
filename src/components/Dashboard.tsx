export function Dashboard() {
  return (
    <section className="dash-sec" id="reporting">
      <div className="wrap">
        <div className="head" style={{ marginBottom: '40px' }}>
          <div className="rv"><span className="eyebrow">Transparent reporting</span><h2>See your revenue cycle <span className="serif">at a glance.</span></h2></div>
          <p className="lede rv" data-d="1">Every client gets a live dashboard with the numbers that matter: clean-claim rate, days in AR, denials by reason and coder accuracy. No waiting for a month-end spreadsheet.</p>
        </div>
        <div className="dash-stage">
          <div className="dash" id="dash" aria-label="Sample reporting dashboard">
            <div className="dash-top"><div className="dots"><i></i><i></i><i></i></div><span>portal.crystalclearone.net · Revenue overview</span><span>Sample data</span></div>
            <div className="dash-body">
              <div className="dash-nav"><span className="on">Overview</span><span>Coding</span><span>Billing</span><span>Denials</span><span>AR aging</span><span>Audits</span><span>Reports</span></div>
              <div className="dash-main">
                <div className="kpis">
                  <div className="kpi"><small>Coding accuracy</small><b>98.5%</b><em>QA verified</em></div>
                  <div className="kpi"><small>Days in AR</small><b>34</b><em className="dn">▼ 6 days</em></div>
                  <div className="kpi"><small>Initial denial rate</small><b>1.8%</b><em className="dn">▼ 2.4 pts</em></div>
                  <div className="kpi"><small>Charts coded</small><b>12,480</b><em>this month</em></div>
                </div>
                <div className="dash-row">
                  <div className="panel"><h4>Coding accuracy, last 6 months</h4>
                    <svg viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true">
                      <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1BB3B0" stopOpacity=".35" /><stop offset="1" stopColor="#1BB3B0" stopOpacity="0" /></linearGradient></defs>
                      <g stroke="#DCE6EC" strokeWidth="1"><path d="M0 30H400M0 70H400M0 110H400" /></g>
                      <path d="M0 110 L80 96 L160 88 L240 70 L320 52 L400 40 L400 150 L0 150Z" fill="url(#area)" />
                      <path d="M0 110 L80 96 L160 88 L240 70 L320 52 L400 40" fill="none" stroke="#0F8B8D" strokeWidth="3" strokeLinejoin="round" />
                      <circle cx="400" cy="40" r="5" fill="#0F8B8D" />
                    </svg>
                  </div>
                  <div className="panel"><h4>Denials by reason</h4>
                    <div className="donut-wrap">
                      <svg viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="15.9" fill="none" stroke="#E7F4F4" strokeWidth="6" />
                        <circle cx="21" cy="21" r="15.9" fill="none" stroke="#0A2D4D" strokeWidth="6" strokeDasharray="38 62" strokeDashoffset="25" />
                        <circle cx="21" cy="21" r="15.9" fill="none" stroke="#0F8B8D" strokeWidth="6" strokeDasharray="27 73" strokeDashoffset="-13" />
                        <circle cx="21" cy="21" r="15.9" fill="none" stroke="#1BB3B0" strokeWidth="6" strokeDasharray="20 80" strokeDashoffset="-40" />
                        <circle cx="21" cy="21" r="15.9" fill="none" stroke="#F2B544" strokeWidth="6" strokeDasharray="15 85" strokeDashoffset="-60" /></svg>
                      <div className="legend"><span><i style={{ background: '#0A2D4D' }}></i>Missing info 38%</span><span><i style={{ background: '#0F8B8D' }}></i>Bundling 27%</span><span><i style={{ background: '#1BB3B0' }}></i>Dx mismatch 20%</span><span><i style={{ background: '#F2B544' }}></i>Prior auth 15%</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="dash-note">Illustrative dashboard with sample data.</p>
      </div>
    </section>
  );
}
