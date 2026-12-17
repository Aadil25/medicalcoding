export function LogoDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="lgNavy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0A2D4D" /><stop offset="1" stopColor="#0D4A6B" /></linearGradient>
        <linearGradient id="lgTeal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0F8B8D" /><stop offset="1" stopColor="#1BB3B0" /></linearGradient>
        <symbol id="cc1" viewBox="0 0 120 60">
          <path d="M33 10a20 20 0 1 0 0 40" fill="none" stroke="url(#lgNavy)" strokeWidth="11" strokeLinecap="round" />
          <path d="M66 10a20 20 0 1 0 0 40" fill="none" stroke="url(#lgNavy)" strokeWidth="11" strokeLinecap="round" />
          <path d="M86 16l14-9v46" fill="none" stroke="url(#lgTeal)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 44c26-4 56-16 108-30-40 18-70 30-96 34z" fill="url(#lgTeal)" />
        </symbol>
      </defs>
    </svg>
  );
}
