'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { UserLevel } from '@/utils/constants';

const SLOT_ID = 'passdropit_com_1000x100_sticky_anchorad_responsive';
const NETWORK = '/147246189,22860018223';

const DESKTOP_SIZES: number[][] = [
  [1000,100],[970,90],[728,90],[990,90],[970,50],[960,90],[950,90],[980,90],
];
const MOBILE_SIZES: number[][] = [[320,100],[300,100],[320,50],[300,50]];

/**
 * Sticky anchor ad. The slot is defined only once the session has resolved to a
 * non-Pro user, so Pro/Admin users never trigger an ad request.
 *
 * initial load is disabled, so display() alone never fetches an ad. Setupad's
 * wrapper scans the defined slots once at startup; initializeAdUnit() covers
 * slots defined after that scan and is a no-op before it. Both calls are needed.
 */
export default function StickyAnchorAd() {
  const { data: session, status } = useSession();
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
    // Keep the last known answer while the session is (re)loading.
    if (status === 'loading') return;
    setShowAd((session?.user?.level ?? UserLevel.Normal) < UserLevel.Pro);
  }, [status, session]);

  useEffect(() => {
    if (!showAd) return;

    window.googletag = window.googletag || { cmd: [] };
    const gt = window.googletag;
    let slot: GptSlot | null = null;

    gt.cmd.push(() => {
      const isDesktop = window.innerWidth > 1000;
      slot = gt.defineSlot(
        isDesktop
          ? `${NETWORK}/passdropit.com_1000x100_sticky_anchorad_desktop`
          : `${NETWORK}/passdropit.com_320x100_sticky_anchorad_mobile`,
        isDesktop ? DESKTOP_SIZES : MOBILE_SIZES,
        SLOT_ID,
      );
      if (!slot) return;
      slot.addService(gt.pubads());
      gt.display(SLOT_ID);
      window.stpd?.initializeAdUnit?.(SLOT_ID);
    });

    return () => {
      gt.cmd.push(() => {
        if (!slot) return;
        window.stpd?.terminateAdunit?.(SLOT_ID);
        gt.destroySlots([slot]);
      });
    };
  }, [showAd]);

  return showAd ? <div id={SLOT_ID} /> : null;
}
