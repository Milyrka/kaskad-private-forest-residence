"use client";

interface LoadingScreenProps {
  progress: number;
  hidden: boolean;
}

export default function LoadingScreen({ progress, hidden }: LoadingScreenProps) {
  return (
    <div className={`loading-screen${hidden ? " hidden" : ""}`}>
      <div className="loading-brand">Kaskad</div>
      <div className="loading-bar-track">
        <div
          className="loading-bar-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="loading-count">
        Loading {progress}%
      </div>
    </div>
  );
}
