// The stars, circles, and triangles from the mascot's celebration art, redrawn so they stay sharp at any size
type Shape = "star" | "circle" | "triangle";
type Color = "yellow" | "pink" | "blue";

const fills: Record<Color, string> = {
  yellow: "var(--color-party-yellow)",
  pink: "var(--color-party-pink)",
  blue: "var(--color-party-blue)",
};

const shapes: Record<Shape, React.ReactNode> = {
  star: (
    <path d="M12 2.4c.8 0 1.5.5 1.8 1.2l1.9 4.5 4.9.5c1.7.2 2.4 2.3 1.1 3.4l-3.7 3.2 1.1 4.8c.4 1.7-1.4 3-2.9 2.1L12 18.6l-4.2 2.5c-1.5.9-3.3-.4-2.9-2.1L6 14.2l-3.7-3.2c-1.3-1.1-.6-3.2 1.1-3.4l4.9-.5 1.9-4.5c.3-.7 1-1.2 1.8-1.2Z" />
  ),
  circle: <circle cx="12" cy="12" r="11" />,
  triangle: (
    <path d="M5.2 3.6c.3-1.5 2-2.2 3.3-1.3l11.8 8.2c1.3.9 1.1 2.9-.4 3.5L6.1 19.9c-1.5.6-3-.7-2.7-2.2L5.2 3.6Z" />
  ),
};

export function Piece({
  shape,
  color,
  className = "",
  delay = 0,
}: {
  shape: Shape;
  color: Color;
  className?: string;
  delay?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={fills[color]}
      className={`pointer-events-none absolute animate-drift ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {shapes[shape]}
    </svg>
  );
}
