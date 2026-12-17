import { useEffect, useState } from 'react';

const format = (timeZone: string) =>
  new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone }).format(new Date());

/** US Eastern and India times, refreshed every 30s. */
export function useClocks() {
  const [time, setTime] = useState({ us: '--:--', india: '--:--' });
  useEffect(() => {
    const update = () => {
      try {
        setTime({ us: format('America/New_York'), india: format('Asia/Kolkata') });
      } catch {
        /* time zone data unavailable: keep the placeholder */
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}
