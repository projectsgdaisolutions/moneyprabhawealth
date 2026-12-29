import type { Transition } from 'framer-motion';

export const SPRING_NAV_PILL: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 28,
  mass: 1,
};

export const SPRING_SMOOTH: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 32,
};

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 30,
};

export const SPRING_BOUNCY: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 24,
};

export const SPRING_BUBBLE: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 28,
};
