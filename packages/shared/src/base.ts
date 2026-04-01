export type EntityStatus = "online" | "offline" | "warning" | "unknown";

export interface NamedEntity {
  readonly id: string;
  readonly name: string;
}
