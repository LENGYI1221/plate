import type { CSSProperties } from "react";

interface StatCardProps {
  readonly label: string;
  readonly value: number;
  readonly accent: string;
}

export function StatCard({ label, value, accent }: StatCardProps) {
  const style = {
    "--accent": accent
  } as CSSProperties;

  return (
    <article className="stat-card" style={style}>
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}
