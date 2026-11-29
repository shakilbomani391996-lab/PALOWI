interface WaveformMarkProps {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}

export function WaveformMark({
  className = 'w-full max-w-[320px] h-10',
  strokeColor = '#0a0a0a',
  accentColor = '#b8964c',
}: WaveformMarkProps) {
  return (
    <svg
      viewBox="0 0 360 48"
      fill="none"
      className={className}
      aria-label="PALOWI Life Frequency Waveform"
    >
      <line
        x1="0"
        y1="24"
        x2="360"
        y2="24"
        stroke={strokeColor}
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path
        d="M0 24 L42 24 L62 12 L80 34 L98 8 L118 39 L138 16 L154 29 L174 5 L194 43 L214 14 L232 32 L252 10 L272 36 L292 18 L310 24 L360 24"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <circle cx="174" cy="5" r="2.5" fill={accentColor} />
      <circle cx="194" cy="43" r="2.5" fill={strokeColor} />
    </svg>
  );
}

export function CrownMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 16L4 5L9.5 10.5L12 3L14.5 10.5L20 5L22 16H2Z" />
      <line x1="2" y1="19" x2="22" y2="19" />
    </svg>
  );
}
