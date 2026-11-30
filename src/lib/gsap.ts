import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

gsap.defaults({
  duration: 0.45,
  ease: 'expo.out',
});

export const MOTION = {
  easeOut: 'expo.out',
  easeInOut: 'power3.inOut',
  easeSnap: 'back.out(1.35)',
  unit: 0.45,
  stagger: 0.055,
} as const;

export { gsap, useGSAP };
