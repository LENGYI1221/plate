import type {
  Device,
  Host,
  NasNode,
  Screen,
  ScreenClientConnection
} from "@plate/shared";

import type { ApiEnvelope, DashboardData, TopologyOverviewResponse } from "./types";

const API_BASE_URL = "http://127.0.0.1:4010";

export async function fetchDashboardData(): Promise<DashboardData> {
  const [overview, screens, hosts, devices, nasNodes, connectedScreens] = await Promise.all([
    get<TopologyOverviewResponse>("/api/v1/topology/overview"),
    get<Screen[]>("/api/v1/topology/screens"),
    get<Host[]>("/api/v1/topology/hosts"),
    get<Device[]>("/api/v1/topology/devices"),
    get<NasNode[]>("/api/v1/topology/nas"),
    get<ScreenClientConnection[]>("/api/v1/realtime/screens")
  ]);

  return {
    overview,
    screens,
    hosts,
    devices,
    nasNodes,
    connectedScreens
  };
}

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed for ${path} with ${response.status}`);
  }

  const payload = (await response.json()) as ApiEnvelope<T>;
  return payload.data;
}
