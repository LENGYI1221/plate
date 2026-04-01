import type { EntityStatus, NamedEntity } from "./base.js";

export type ScreenEndpointType = "tv-box" | "mini-pc" | "raspberry-pi" | "kiosk" | "native-input";
export type ScreenMode = "dashboard" | "browser" | "stream" | "host-source" | "notification";

export interface Screen extends NamedEntity {
  readonly roomId: string;
  readonly status: EntityStatus;
  readonly endpointType: ScreenEndpointType;
  readonly supportedModes: ScreenMode[];
}
