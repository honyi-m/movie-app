const RatingCircle = ({ rating, size = 80, stroke = 6 }) => {
  const normalizedRating = Math.min(Math.max(Number(rating), 0), 10);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (normalizedRating / 10) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        {/* background */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.15)"
          strokeWidth={stroke}
          fill="none"
        />

        {/* progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#7C5CFC"
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>

      <span className="absolute text-xl font-bold">
        {normalizedRating.toFixed(1)}
      </span>
    </div>
  );
};

export default RatingCircle;
