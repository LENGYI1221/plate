# Plate

`Plate` is a home orchestration platform for smart devices, multi-host signal routing, screen control, and NAS-backed media/data workflows.

## Vision

The system acts as a unified household control plane:

- manage smart home devices and room topology
- register hosts, displays, and NAS nodes
- route content or signals to specific screens
- sync state and events across devices in real time
- automate scenes based on triggers, schedules, or system status

## Repository Layout

```text
apps/
  api/                  Core business API and realtime gateway
  web-admin/            Admin console for devices, rooms, screens, hosts
  screen-client/        Display endpoint runtime for TVs, monitors, kiosks
  mobile-hub/           Future mobile control app placeholder
  device-gateway/       MQTT/device adapter service
  stream-orchestrator/  Stream and signal routing coordinator
packages/
  shared/               Shared types, schemas, constants
  ui/                   Shared UI building blocks
infra/
  docker/               Local containers and stack definitions
  srs/                  Future streaming/media server configs
docs/
  architecture.md       Hardware/software architecture draft
```

## Core Domains

- Space: homes, rooms, zones, screens
- Device: sensors, actuators, gateways, online state
- Host: PCs, mini hosts, HTPCs, compute nodes
- Media: streams, sources, sessions, routing targets
- Automation: triggers, rules, scenes, schedules
- Storage: NAS nodes, recordings, assets, backups

## Suggested First Milestone

Build a working MVP with these capabilities:

1. register rooms, screens, hosts, NAS nodes, and smart devices
2. show live topology and online status in the admin console
3. send a screen command to display a page, stream, or host source
4. receive device events over MQTT/WebSocket
5. execute a basic automation rule across devices and screens

## Local Development

Requirements:

- Node.js 22+
- npm 10+

Commands:

```bash
npm install
npm run dev:api
npm run dev --workspace @plate/web-admin
```

Useful endpoints after startup:

- `GET http://localhost:4010/health`
- `GET http://localhost:4010/api/v1/topology/overview`
- `GET http://localhost:4010/api/v1/realtime/screens`
- `WS ws://localhost:4010/ws`

The API binds to `127.0.0.1:4010` by default for local development.
The admin UI runs on `http://127.0.0.1:4173` by default.

## Next Steps

- define domain entities and API contracts
- scaffold the first runnable services
- pick the initial communication protocols per device category
- model the screen routing lifecycle and rule engine behavior
