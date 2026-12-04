'use client';
// Accessibility fix (WCAG 2.4.3 Focus Order, 4.1.3 Status Messages):
// after a release succeeds or fails, the page reloads scrolled down and keyboard
// focus is lost. This wrapper moves focus to the result message and scrolls it
// into view, so keyboard, screen-reader and zoom users see what happened.
import { useEffect, useRef } from 'react';

export default function FocusOnMount({ id, className, role, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <div id={id} ref={ref} tabIndex={-1} className={className} role={role}>
      {children}
    </div>
  );
}
