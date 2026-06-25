const EASE_SMOOTH = [0.22, 1, 0.36, 1];

// ── Scene data helpers ──────────────────────────────────────────────

export function parseSceneNumber(sceneId) {
  return parseInt(sceneId.replace('scene_', ''), 10);
}

export function getImagePath(sceneId) {
  const num = parseSceneNumber(sceneId);
  return `/assets/Scene ${num}.png`;
}

export function clampIndex(index, length) {
  return Math.max(0, Math.min(index, length - 1));
}

export function isLastScene(index, totalScenes) {
  return index >= totalScenes - 1;
}

// ── Framer Motion variants ──────────────────────────────────────────

export const sceneVariants = {
  enter: { opacity: 0, y: 30 },
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: -30,
    transition: { duration: 0.6, ease: EASE_SMOOTH },
  },
};

export const illustrationVariants = {
  enter: { opacity: 0, filter: 'blur(8px)', y: 15 },
  center: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 1, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    filter: 'blur(8px)',
    y: -15,
    transition: { duration: 0.6, ease: EASE_SMOOTH },
  },
};

export const splashVariants = {
  enter: { opacity: 0, scale: 0.95 },
  center: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 1, ease: EASE_SMOOTH },
  },
};
