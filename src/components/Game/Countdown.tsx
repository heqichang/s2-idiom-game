interface CountdownProps {
  timeLeft: number;
  totalTime: number;
}

export function Countdown({ timeLeft, totalTime }: CountdownProps) {
  const percentage = (timeLeft / totalTime) * 100;
  const isWarning = timeLeft <= 3;
  const isCritical = timeLeft <= 1;

  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-16 h-16">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 72 72">
        <circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          stroke="#e7e5e4"
          strokeWidth="4"
        />
        <circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          stroke={isCritical ? '#ef4444' : isWarning ? '#f59e0b' : '#22c55e'}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-100"
        />
      </svg>
      <div
        className={`absolute inset-0 flex items-center justify-center font-bold text-lg ${
          isCritical
            ? 'text-red-500 animate-pulse'
            : isWarning
            ? 'text-amber-500'
            : 'text-stone-700'
        }`}
      >
        {Math.ceil(timeLeft)}
      </div>
    </div>
  );
}
