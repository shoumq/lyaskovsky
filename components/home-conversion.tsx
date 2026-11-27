'use client';

import { useEffect } from 'react';

export function dispatchConversion(event: string, position?: string) {
  window.dispatchEvent(new CustomEvent('lyaskovsky:conversion', {
    detail: position ? { event, position } : { event },
  }));
}

export function HomeConversion() {
  useEffect(() => {
    dispatchConversion('homepage_view');
    function trackEstimate(event: MouseEvent) {
      const position = (event.target as Element).closest<HTMLElement>('[data-estimate-position]')?.dataset.estimatePosition;
      if (position) dispatchConversion('estimate_clicked', position);
    }
    document.addEventListener('click', trackEstimate);
    return () => document.removeEventListener('click', trackEstimate);
  }, []);

  return null;
}
