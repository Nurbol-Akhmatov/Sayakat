// Meander tile ("cow head" wave), 24x32, seamless horizontal strip.
// Rendered as a data-URI CSS background so it repeats without distortion.
export const meanderTile = (color: string): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 32" width="24" height="32" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="miter"><path d="M0 26 H6 V6 H18 V26 H24"/><rect x="9" y="12" width="6" height="6" fill="${color}" stroke="none"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

// Koshkar muyuz strip tile, 64x32 (2:1), seamless horizontal repeat.
export const hornStripTile = (color: string): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 32" width="64" height="32" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"><path d="M32 24 C38 24 47 20 47 13 C47 7 41 5 37 8 C34 10 35 15 39 15"/><path d="M32 24 C26 24 17 20 17 13 C17 7 23 5 27 8 C30 10 29 15 25 15"/><circle cx="32" cy="24" r="4" fill="${color}" stroke="none"/><path d="M0 16 L6 10 L12 16 L6 22 Z" fill="${color}" stroke="none"/><path d="M52 16 L58 10 L64 16 L58 22 Z" fill="${color}" stroke="none"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

// Shyrdak tile 120x120: filled diamonds with koshkar muyuz center, carpet-like.
export const shyrdakTile = (): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><rect width="120" height="120" fill="#1B2A41"/><path d="M60 6 L114 60 L60 114 L6 60 Z" fill="#C8102E"/><path d="M60 20 L100 60 L60 100 L20 60 Z" fill="#F9C80E"/><path d="M60 34 L86 60 L60 86 L34 60 Z" fill="#1B2A41"/><g stroke="#C8102E" stroke-width="7" stroke-linecap="round" fill="none"><path d="M60 74 C68 74 79 69 79 60 C79 52 72 49 67 53 C63 56 64 62 69 62"/><path d="M60 74 C52 74 41 69 41 60 C41 52 48 49 53 53 C57 56 56 62 51 62"/></g><circle cx="60" cy="74" r="5" fill="#C8102E"/><path d="M0 0 C12 0 17 6 17 17 M0 0 C0 12 6 17 17 17" fill="none" stroke="#F9C80E" stroke-width="4" stroke-linecap="round"/><path d="M120 0 C108 0 103 6 103 17 M120 0 C120 12 114 17 103 17" fill="none" stroke="#F9C80E" stroke-width="4" stroke-linecap="round"/><path d="M0 120 C12 120 17 114 17 103 M0 120 C0 108 6 103 17 103" fill="none" stroke="#F9C80E" stroke-width="4" stroke-linecap="round"/><path d="M120 120 C108 120 103 114 103 103 M120 120 C120 108 114 103 103 103" fill="none" stroke="#F9C80E" stroke-width="4" stroke-linecap="round"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};
