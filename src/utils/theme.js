export const colors = {
  text: '#262626',
  textMuted: '#737373',
  background: '#FDFDFD',
  border: '#d4d4d8',
};

export const fonts = {
  serif: 'Georgia, serif',
  sans: 'Inter, sans-serif',
};

export const easeSmooth = [0.22, 1, 0.36, 1];

export function fadeUpProps(duration = 0.8, delay = 0, y = 20) {
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration, delay, ease: easeSmooth },
  };
}

export const iconStyle = {
  width: '24px',
  height: '24px',
  strokeWidth: 1.5,
  opacity: 0.65,
  color: colors.text,
};
