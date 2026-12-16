'use client';

import { useEffect, useState } from 'react';

// Both paginated lists in this article page in smaller steps on a phone,
// where a desktop-sized page is a very long scroll before the button
// comes back into reach.
//
// The server has no viewport, so it renders the desktop step and the
// phone narrows to the mobile step once the media query resolves. Both
// lists sit deep in a long article, well past the point where hydration
// has finished, so nobody watches that adjustment happen.
export function usePageSize(desktop: number, mobile: number): number {
  const [page, setPage] = useState(desktop);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 699px)');
    const sync = () => setPage(mq.matches ? mobile : desktop);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [desktop, mobile]);

  return page;
}
