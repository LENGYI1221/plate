import type {
  Device,
  Home,
  Host,
  NasNode,
  Room,
  Screen
} from "@plate/shared";

import type { TopologyDatabase } from "./topology.types.js";

const homes: Home[] = [
  {
    id: "home-main",
    name: "Primary Home",
    status: "online",
    timezone: "Asia/Shanghai"
  }
];

const rooms: Room[] = [
  {
    id: "room-living-room",
    homeId: "home-main",
    name: "Living Room",
    status: "online"
  },
  {
    id: "room-office",
    homeId: "home-main",
    name: "Office",
    status: "online"
  },
  {
    id: "room-entry",
    homeId: "home-main",
    name: "Entry",
    status: "online"
  },
  {
    id: "room-bedroom",
    homeId: "home-main",
    name: "Bedroom",
    status: "online"
  },
  {
    id: "room-kitchen",
    homeId: "home-main",
    name: "Kitchen",
    status: "online"
  },
  {
    id: "room-server-closet",
    homeId: "home-main",
    name: "Server Closet",
    status: "warning"
  }
];

const screens: Screen[] = [
  {
    id: "screen-living-room-tv",
    name: "Living Room TV",
    roomId: "room-living-room",
    status: "online",
    endpointType: "tv-box",
    supportedModes: ["dashboard", "stream", "host-source"]
  },
  {
    id: "screen-office-monitor-a",
    name: "Office Monitor A",
    roomId: "room-office",
    status: "online",
    endpointType: "mini-pc",
    supportedModes: ["dashboard", "browser", "host-source"]
  },
  {
    id: "screen-bedroom-panel",
    name: "Bedroom Smart Panel",
    roomId: "room-bedroom",
    status: "online",
    endpointType: "kiosk",
    supportedModes: ["dashboard", "browser", "notification"]
  },
  {
    id: "screen-kitchen-board",
    name: "Kitchen Info Board",
    roomId: "room-kitchen",
    status: "warning",
    endpointType: "raspberry-pi",
    supportedModes: ["dashboard", "notification", "stream"]
  }
];

const hosts: Host[] = [
  {
    id: "host-office-main",
    name: "Office Main Workstation",
    roomId: "room-office",
    status: "online",
    role: "workstation",
    signalOutputs: ["hdmi-a", "displayport-1"]
  },
  {
    id: "host-media-htpc",
    name: "Media HTPC",
    roomId: "room-living-room",
    status: "online",
    role: "media",
    signalOutputs: ["hdmi-main"]
  },
  {
    id: "host-ai-node",
    name: "AI Compute Node",
    roomId: "room-server-closet",
    status: "online",
    role: "compute",
    signalOutputs: ["virtual-display-1"]
  },
  {
    id: "host-automation-core",
    name: "Automation Core",
    roomId: "room-server-closet",
    status: "warning",
    role: "control",
    signalOutputs: ["virtual-dashboard"]
  }
];

const devices: Device[] = [
  {
    id: "device-entry-motion",
    name: "Entry Motion Sensor",
    roomId: "room-entry",
    category: "sensor",
    protocol: "zigbee",
    status: "online",
    capabilities: ["motion", "battery"]
  },
  {
    id: "device-living-ac",
    name: "Living Room AC",
    roomId: "room-living-room",
    category: "hvac",
    protocol: "wifi",
    status: "online",
    capabilities: ["power", "temperature", "mode"]
  },
  {
    id: "device-living-main-light",
    name: "Living Main Light",
    roomId: "room-living-room",
    category: "light",
    protocol: "zigbee",
    status: "online",
    capabilities: ["power", "brightness", "color-temperature"]
  },
  {
    id: "device-bedroom-curtain",
    name: "Bedroom Curtain Motor",
    roomId: "room-bedroom",
    category: "curtain",
    protocol: "zigbee",
    status: "online",
    capabilities: ["open", "close", "position"]
  },
  {
    id: "device-kitchen-air-sensor",
    name: "Kitchen Air Sensor",
    roomId: "room-kitchen",
    category: "sensor",
    protocol: "mqtt",
    status: "online",
    capabilities: ["pm25", "voc", "temperature", "humidity"]
  },
  {
    id: "device-door-lock",
    name: "Front Door Lock",
    roomId: "room-entry",
    category: "appliance",
    protocol: "wifi",
    status: "warning",
    capabilities: ["lock", "unlock", "battery", "tamper-alert"]
  },
  {
    id: "device-entry-camera",
    name: "Entry Camera",
    roomId: "room-entry",
    category: "camera",
    protocol: "lan",
    status: "online",
    capabilities: ["rtsp", "motion-detection", "snapshot"]
  },
  {
    id: "device-power-gateway",
    name: "Power Gateway",
    roomId: "room-server-closet",
    category: "gateway",
    protocol: "mqtt",
    status: "online",
    capabilities: ["metering", "relay", "heartbeat"]
  }
];

const nasNodes: NasNode[] = [
  {
    id: "nas-primary",
    name: "Primary NAS",
    status: "online",
    role: "primary",
    mounts: ["/media", "/recordings", "/shared"]
  },
  {
    id: "nas-backup",
    name: "Backup NAS",
    status: "online",
    role: "backup",
    mounts: ["/backups", "/archive"]
  },
  {
    id: "nas-media",
    name: "Media NAS",
    status: "online",
    role: "archive",
    mounts: ["/movies", "/music", "/family-videos"]
  }
];

export function createSeedTopologyDatabase(): TopologyDatabase {
  return {
    homes,
    rooms,
    screens,
    hosts,
    devices,
    nasNodes
  };
}
