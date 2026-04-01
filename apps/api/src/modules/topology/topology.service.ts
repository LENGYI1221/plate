import type {
  Device,
  Home,
  Host,
  HomeOverview,
  NasNode,
  Room,
  Screen
} from "@plate/shared";

import { createId } from "../../server/id.js";
import type { TopologyRepository } from "./topology.repository.js";
import type { TopologyOverviewPayload } from "./topology.types.js";

interface TopologyServiceDeps {
  readonly repository: TopologyRepository;
}

export interface TopologyService {
  getOverview(): Promise<TopologyOverviewPayload>;
  getScreens(): Promise<Screen[]>;
  getHosts(): Promise<Host[]>;
  getDevices(): Promise<Device[]>;
  getNasNodes(): Promise<NasNode[]>;
  createHome(input: Omit<Home, "id">): Promise<Home>;
  updateHome(input: Home): Promise<Home | null>;
  createRoom(input: Omit<Room, "id">): Promise<Room>;
  updateRoom(input: Room): Promise<Room | null>;
  createScreen(input: Omit<Screen, "id">): Promise<Screen>;
  updateScreen(input: Screen): Promise<Screen | null>;
  createHost(input: Omit<Host, "id">): Promise<Host>;
  updateHost(input: Host): Promise<Host | null>;
  createDevice(input: Omit<Device, "id">): Promise<Device>;
  updateDevice(input: Device): Promise<Device | null>;
  createNasNode(input: Omit<NasNode, "id">): Promise<NasNode>;
  updateNasNode(input: NasNode): Promise<NasNode | null>;
}

export function createTopologyService({ repository }: TopologyServiceDeps): TopologyService {
  return {
    async getOverview() {
      const database = await repository.getDatabase();
      const summary: HomeOverview = {
        homes: database.homes.length,
        rooms: database.rooms.length,
        screens: database.screens.length,
        hosts: database.hosts.length,
        devices: database.devices.length,
        nasNodes: database.nasNodes.length,
        activeRouteSessions: 0
      };

      return {
        summary,
        homes: database.homes,
        rooms: database.rooms
      };
    },
    async getScreens() {
      return (await repository.getDatabase()).screens;
    },
    async getHosts() {
      return (await repository.getDatabase()).hosts;
    },
    async getDevices() {
      return (await repository.getDatabase()).devices;
    },
    async getNasNodes() {
      return (await repository.getDatabase()).nasNodes;
    },
    async createHome(input) {
      return repository.createHome({
        id: createId("home"),
        ...input
      });
    },
    async updateHome(input) {
      return repository.updateHome(input);
    },
    async createRoom(input) {
      return repository.createRoom({
        id: createId("room"),
        ...input
      });
    },
    async updateRoom(input) {
      return repository.updateRoom(input);
    },
    async createScreen(input) {
      return repository.createScreen({
        id: createId("screen"),
        ...input
      });
    },
    async updateScreen(input) {
      return repository.updateScreen(input);
    },
    async createHost(input) {
      return repository.createHost({
        id: createId("host"),
        ...input
      });
    },
    async updateHost(input) {
      return repository.updateHost(input);
    },
    async createDevice(input) {
      return repository.createDevice({
        id: createId("device"),
        ...input
      });
    },
    async updateDevice(input) {
      return repository.updateDevice(input);
    },
    async createNasNode(input) {
      return repository.createNasNode({
        id: createId("nas"),
        ...input
      });
    },
    async updateNasNode(input) {
      return repository.updateNasNode(input);
    }
  };
}
