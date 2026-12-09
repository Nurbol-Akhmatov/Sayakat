import { meanderTile } from './tiles';

interface OrnamentBorderProps {
  height?: number;
  className?: string;
  color?: string;
}

// Horizontal strip: seamless meander wave, repeated via CSS repeat-x with a
// fixed 24x32 tile so it never stretches. Color flows through the prop.
export default function OrnamentBorder({ height = 32, className, color }: OrnamentBorderProps) {
  const c = color ?? 'var(--yellow, #F9C80E)';
  return (
    <div
      className={className}
      style={{
        height,
        backgroundImage: meanderTile(c),
        backgroundRepeat: 'repeat-x',
        backgroundSize: '24px 32px',
        backgroundPosition: 'left top',
      }}
      aria-hidden="true"
    />
  );
}
