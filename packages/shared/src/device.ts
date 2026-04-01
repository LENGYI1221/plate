import type { EntityStatus, NamedEntity } from "./base.js";

export type DeviceCategory =
  | "sensor"
  | "switch"
  | "light"
  | "camera"
  | "hvac"
  | "curtain"
  | "appliance"
  | "gateway";

export type DeviceProtocol = "mqtt" | "zigbee" | "wifi" | "bluetooth" | "lan";

export interface Device extends NamedEntity {
  readonly roomId: string;
  readonly category: DeviceCategory;
  readonly protocol: DeviceProtocol;
  readonly status: EntityStatus;
  readonly capabilities: string[];
}
