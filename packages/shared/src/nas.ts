import type { EntityStatus, NamedEntity } from "./base.js";

export type NasRole = "primary" | "backup" | "archive";

export interface NasNode extends NamedEntity {
  readonly status: EntityStatus;
  readonly role: NasRole;
  readonly mounts: string[];
}
