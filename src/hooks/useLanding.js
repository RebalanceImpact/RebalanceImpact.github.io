import { useState } from 'react';

// Pages are delivered as ready-made HTML (react-snap), so visitors see the first one before any
// script has run. Whatever is at the top of it has to be visible from the start, and stay put when
// React takes over: text that hides itself in order to fade in leaves a phone on a slow connection
// looking at an empty screen for seconds. A page counts as the landing page until it has been drawn
// once (App calls endLanding); pages opened from links inside the site make their entrance with
// framer-motion.
let landing = true;

export const endLanding = () => {
  landing = false;
};

/** Whether this component came with the page the visitor landed on. Doesn't change while it is mounted. */
export const useLanding = () => useState(() => landing)[0];

/** True while react-snap is saving the page. Drawings that play once scripts run are saved not yet drawn. */
export const isPrerender = typeof navigator !== 'undefined' && navigator.userAgent === 'ReactSnap';
