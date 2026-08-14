import type { ReactNode } from "react";

interface BrandHeaderProps {
  apiStatus: "checking" | "online" | "offline";
}

export function BrandHeader({ apiStatus }: BrandHeaderProps) {
  return (
    <header className="brand-header">
      <div className="brand-mark" aria-hidden="true">
        ●
      </div>
      <div>
        <h1>REDLINK</h1>
        <p>Red Cross Club</p>
        <p>Edgar Lungu National STEM Secondary School</p>
      </div>
      <span className={`api-pill api-${apiStatus}`}>
        <span className="api-dot" />
        {apiStatus === "checking"
          ? "Connecting"
          : apiStatus === "online"
            ? "API online"
            : "Prototype mode"}
      </span>
    </header>
  );
}

export function BrandFooter() {
  return (
    <footer className="brand-footer">
      <p>● REDLINK — Red Cross Club</p>
      <p>Edgar Lungu National STEM Secondary School</p>
      <p>“When Everyone Freezes, We Respond.”</p>
    </footer>
  );
}

export function PageCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function BackButton({
  onClick,
  children = "← Back Home",
}: {
  onClick: () => void;
  children?: ReactNode;
}) {
  return (
    <button className="button button-secondary" onClick={onClick}>
      {children}
    </button>
  );
}

export function ProgressBar({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="progress-wrap">
      <div className="progress-bar" aria-label={label}>
        <div className="progress-fill" style={{ width: `${value}%` }} />
      </div>
      <p className="progress-label">{label}</p>
    </div>
  );
}