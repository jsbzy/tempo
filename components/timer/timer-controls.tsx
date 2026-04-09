"use client";

interface TimerControlsProps {
  running: boolean;
  onToggle: () => void;
  onReset: () => void;
  audioEnabled: boolean;
  onAudioToggle: () => void;
}

export function TimerControls({
  running,
  onToggle,
  onReset,
  audioEnabled,
  onAudioToggle,
}: TimerControlsProps) {
  return (
    <div className="flex items-center gap-8">
      {/* Reset */}
      <button
        onClick={onReset}
        className="w-12 h-12 flex items-center justify-center rounded-full transition-opacity"
        style={{ color: "var(--muted)" }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M4 10a6 6 0 1 1 1.5 3.97"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M4 14V10h4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Play/Pause */}
      <button
        onClick={onToggle}
        className="w-16 h-16 flex items-center justify-center rounded-full border transition-all"
        style={{
          borderColor: "var(--fg)",
          color: "var(--fg)",
          opacity: 0.8,
        }}
      >
        {running ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <rect x="5" y="3" width="3.5" height="14" rx="1" />
            <rect x="11.5" y="3" width="3.5" height="14" rx="1" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M6 3.5v13l11-6.5z" />
          </svg>
        )}
      </button>

      {/* Audio toggle */}
      <button
        onClick={onAudioToggle}
        className="w-12 h-12 flex items-center justify-center rounded-full transition-opacity"
        style={{ color: "var(--muted)", opacity: audioEnabled ? 1 : 0.3 }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          {audioEnabled ? (
            <>
              <path
                d="M3 8v4h3l4 4V4L6 8H3z"
                fill="currentColor"
              />
              <path
                d="M14 7.5a3.5 3.5 0 0 1 0 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <path
                d="M3 8v4h3l4 4V4L6 8H3z"
                fill="currentColor"
              />
              <path
                d="M14 8l4 4M18 8l-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
