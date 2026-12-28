'use client';

import React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import AdSlot from '@/components/AdSlot';

const RAIL_WIDTH = 300; // widest side rail creative
const GUTTER = 16;
const TOP = 104; // clears the 97px sticky top bar
const RESERVED = 2 * (RAIL_WIDTH + GUTTER);

const RAILS_QUERY = '(min-width:1300px)';

// Between these widths the rails fit, but the column left between them is too
// narrow for a 1140px in-article ad, which would run underneath the rails.
export const NO_IN_ARTICLE_QUERY = '(min-width:1300px) and (max-width:1819.95px)';

/** Apply to page content next to the rails so it is never covered by them. */
export const besideRailsSx = {
  [`@media ${RAILS_QUERY}`]: { maxWidth: `min(1440px, calc(100% - ${RESERVED}px))` },
};

/**
 * Left and right side ads, pinned to the screen edges. Rendered only when the
 * screen is wide enough to fit them beside the content.
 */
export default function SideRailAds({ page }: { page: string }) {
  const fits = useMediaQuery(RAILS_QUERY);
  if (!fits) return null;

  return (
    <>
      <AdSlot tagId="4218" slotId={`${page}-left`} style={{ position: 'fixed', left: 0, top: TOP }} />
      <AdSlot tagId="4219" slotId={`${page}-right`} style={{ position: 'fixed', right: 0, top: TOP }} />
    </>
  );
}
