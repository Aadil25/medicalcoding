import { Fragment } from 'react';

/* Words wrapped in * are highlighted. useScrollEngine lights them one by one. */
const text =
  'Every patient chart tells a story. Our job is to make sure the claim tells the *same* *story*, accurately, compliantly and on time, so your physicians can focus on *care* and your revenue stays *clear*.';

const words = text.split(' ').map((w, i) => (
  <Fragment key={i}>
    {i > 0 && ' '}
    <span className={w.includes('*') ? 'w hl' : 'w'}>{w.replace(/\*/g, '')}</span>
  </Fragment>
));

export function Statement() {
  return (
    <section className="statement">
      <div className="wrap">
        <span className="eyebrow" style={{ marginBottom: '30px' }}>Why we exist</span>
        <p id="scrub" style={{ marginTop: '26px' }}>{words}</p>
        <div className="sig"><i></i>Crystal Clear One.net LLC · Clarity. Innovation. Excellence.</div>
      </div>
    </section>
  );
}
