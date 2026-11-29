import { useEffect, useState } from 'react';

/** True while the element with `id` sits under the top `band` pixels of the viewport (e.g. behind a fixed nav). */
export function useOverSection(id: string, band = 64) {
  const [over, setOver] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = document.getElementById(id);
      if (!el) return setOver(false);
      const r = el.getBoundingClientRect();
      setOver(r.top < band && r.bottom > band / 2);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [id, band]);

  return over;
}
