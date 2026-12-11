export default function MatchDots({ total, filled, color = 'elevation' }) {
  if (total < 2 || filled === 0) return null;
  return (
    <span className={`bitt-match-dots bitt-match-dots--${color}`} aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <i key={index} className={index < filled ? 'is-filled' : undefined} />
      ))}
    </span>
  );
}
