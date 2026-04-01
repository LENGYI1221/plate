interface StatusPillProps {
  readonly children: string;
  readonly tone?: "green" | "amber" | "slate" | "blue";
}

export function StatusPill({ children, tone = "slate" }: StatusPillProps) {
  return <span className={`status-pill status-pill--${tone}`}>{children}</span>;
}
