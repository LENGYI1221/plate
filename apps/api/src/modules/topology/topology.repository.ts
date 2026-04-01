import { resolve } from "node:path";

import type {
  Device,
  Home,
  Host,
  NasNode,
  Room,
  Screen
} from "@plate/shared";

import { createJsonFileStore } from "../../server/json-file-store.js";
import type { TopologyDatabase } from "./topology.types.js";
import { createSeedTopologyDatabase } from "./topology.seed.js";

export interface TopologyRepository {
  getDatabase(): Promise<TopologyDatabase>;
  createHome(input: Home): Promise<Home>;
  updateHome(input: Home): Promise<Home | null>;
  createRoom(input: Room): Promise<Room>;
  updateRoom(input: Room): Promise<Room | null>;
  createScreen(input: Screen): Promise<Screen>;
  updateScreen(input: Screen): Promise<Screen | null>;
  createHost(input: Host): Promise<Host>;
  updateHost(input: Host): Promise<Host | null>;
  createDevice(input: Device): Promise<Device>;
  updateDevice(input: Device): Promise<Device | null>;
  createNasNode(input: NasNode): Promise<NasNode>;
  updateNasNode(input: NasNode): Promise<NasNode | null>;
}

export function createTopologyRepository(): TopologyRepository {
  const store = createJsonFileStore<TopologyDatabase>(
    resolve(process.cwd(), "apps/api/data/dev-db.json"),
    createSeedTopologyDatabase()
  );

  return {
    async getDatabase() {
      return store.read();
    },
    async createHome(input) {
      return appendEntity("homes", input);
    },
    async updateHome(input) {
      return updateEntity("homes", input);
    },
    async createRoom(input) {
      return appendEntity("rooms", input);
    },
    async updateRoom(input) {
      return updateEntity("rooms", input);
    },
    async createScreen(input) {
      return appendEntity("screens", input);
    },
    async updateScreen(input) {
      return updateEntity("screens", input);
    },
    async createHost(input) {
      return appendEntity("hosts", input);
    },
    async updateHost(input) {
      return updateEntity("hosts", input);
    },
    async createDevice(input) {
      return appendEntity("devices", input);
    },
    async updateDevice(input) {
      return updateEntity("devices", input);
    },
    async createNasNode(input) {
      return appendEntity("nasNodes", input);
    },
    async updateNasNode(input) {
      return updateEntity("nasNodes", input);
    }
  };

  async function appendEntity<K extends keyof TopologyDatabase>(
    key: K,
    entity: TopologyDatabase[K][number]
  ): Promise<TopologyDatabase[K][number]> {
    const database = await store.read();
    const updated = [...database[key], entity] as TopologyDatabase[K];
    await store.write({
      ...database,
      [key]: updated
    });
    return entity;
  }

  async function updateEntity<K extends keyof TopologyDatabase>(
    key: K,
    entity: TopologyDatabase[K][number] & { id: string }
  ): Promise<TopologyDatabase[K][number] | null> {
    const database = await store.read();
    const current = database[key] as Array<{ id: string }>;
    const index = current.findIndex((item) => item.id === entity.id);

    if (index === -1) {
      return null;
    }

    const updated = [...database[key]] as Array<TopologyDatabase[K][number]>;
    updated[index] = entity;

    await store.write({
      ...database,
      [key]: updated
    });

    return entity;
  }
}
