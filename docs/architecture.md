# Plate Architecture Draft

## 1. Goal

Plate is a household digital orchestration platform that combines:

- smart home device management
- multi-host and multi-screen signal routing
- NAS-backed storage, media, and automation data
- real-time event delivery and scene control

It is not a public streaming platform. The primary environment is a private home or small private space with multiple compute hosts, displays, sensors, and storage nodes.

## 2. High-Level Topology

```text
                           +----------------------+
                           |   Web Admin / H5     |
                           |  Mobile Control UI   |
                           +----------+-----------+
                                      |
                             REST / WebSocket
                                      |
+-------------+     MQTT     +--------v---------+      Control API      +------------------+
| Smart Home  +------------->+  Core Platform   +---------------------->+ Screen Clients   |
| Devices     |              |  API + Realtime  |                       | TV / Pi / NUC    |
+-------------+              +---+----------+---+                       +------------------+
                                 |          |
                                 |          +------------------+
                                 |                             |
                                 |                      +------v------+
                                 |                      | Automation  |
                                 |                      | Rule Engine |
                                 |                      +-------------+
                                 |
                                 | Stream / Route Commands
                                 |
                  +--------------v--------------+
                  |  Stream Orchestrator        |
                  |  Source / Session Routing   |
                  +------+-----------+----------+
                         |           |
                         |           |
                +--------v--+    +---v------------------+
                | Hosts /   |    | HDMI Matrix / KVM /  |
                | PCs / HTPC|    | Encoders / Decoders  |
                +-----------+    +----------------------+

                  +-------------------------------------+
                  | NAS / Storage / Media / Backups     |
                  +-------------------------------------+
```

## 3. Hardware Architecture

### 3.1 Core Control Layer

Recommended deployment:

- 1 always-on control host or mini server
- 4+ CPU cores
- 16 GB RAM minimum
- SSD system disk
- 1 Gbps minimum networking, 2.5 Gbps preferred

Responsibilities:

- run business backend
- run MQTT broker and realtime gateway
- manage topology, state, automation, and routing metadata
- expose admin and household control interfaces

### 3.2 Storage Layer

Recommended roles:

- Primary NAS: media library, recordings, shared assets, exports
- Secondary NAS: backups, snapshots, archival, replication

Responsibilities:

- persistent storage for assets and logs
- recordings and snapshots from cameras or sessions
- rule execution artifacts and configuration backups

### 3.3 Display and Signal Layer

The display system should support both hardware switching and software-driven content.

#### Hardware path

Use for:

- gaming
- BIOS/native host output
- low-latency desktop usage
- full fidelity source switching

Recommended hardware:

- HDMI matrix
- KVM over IP
- HDMI encoders/decoders if routing over network

#### Software path

Use for:

- dashboards
- camera walls
- notifications
- room status boards
- browser-rendered control views

Recommended screen endpoints:

- Raspberry Pi
- Intel NUC
- mini PC
- Android box with kiosk mode

### 3.4 Smart Device Layer

Device categories:

- lighting
- curtain/blind control
- HVAC
- cameras
- access control
- power monitoring
- presence and environmental sensors

Recommended protocol entry points:

- Zigbee coordinator for low-power devices
- Wi-Fi LAN APIs where available
- MQTT as the normalized event bus
- optional Home Assistant interoperability as an adapter layer

### 3.5 Network Layer

Recommended network segmentation:

- core services and NAS
- IoT devices
- media/screens
- general user devices

Preferred physical layout:

- control host and NAS on wired connections
- screen clients on wired connections where possible
- high-bitrate cameras and streaming devices isolated from general traffic

## 4. Software Architecture

## 4.1 Frontend Apps

### Web Admin

Used for:

- manage homes, rooms, zones
- register screens, hosts, NAS nodes, smart devices
- configure scenes and automation rules
- monitor status, logs, and active routes

### Screen Client

Used for:

- receive screen assignment commands
- render dashboard, browser app, stream, or notification layer
- report health and current session status

### Mobile Hub

Future control surface for:

- room-level quick actions
- household overview
- alerts and approvals

## 4.2 Backend Services

### Core API

Owns:

- authentication and RBAC
- topology entities
- device and host inventories
- screen sessions and route metadata
- rules, scenes, schedules

### Device Gateway

Owns:

- MQTT integration
- protocol adapters
- device registration and capability normalization
- online/offline state updates

### Stream Orchestrator

Owns:

- source catalog
- target screen assignments
- route lifecycle
- stream/session metadata
- hardware bridge integration points

### Realtime Gateway

Owns:

- WebSocket event fan-out
- live dashboard updates
- push commands for screen clients

### Rule Engine

Owns:

- trigger evaluation
- delayed or scheduled execution
- actions across devices, screens, and notifications

## 4.3 Shared Platform Services

- PostgreSQL for durable relational state
- Redis for cache, ephemeral status, and event fan-out
- object or NAS-backed storage for assets and media

## 5. Core Domain Model

Primary entities:

- Home
- Room
- Zone
- Screen
- Host
- NASNode
- Device
- DeviceCapability
- Source
- RouteSession
- Scene
- AutomationRule
- EventLog

## 6. Key Runtime Flows

### 6.1 Screen Routing Flow

1. user selects a target screen
2. platform resolves current screen availability and capabilities
3. orchestrator assigns a source to the target
4. screen client receives a command over WebSocket
5. client launches the requested view, stream, or route mode
6. session state is reported back to the platform

### 6.2 Device Event Flow

1. device or gateway publishes an event
2. device gateway normalizes payload and updates device state
3. core platform persists meaningful changes
4. realtime gateway pushes updates to subscribed clients
5. rule engine evaluates matching automations

### 6.3 Automation Flow

Example:

- motion detected at entrance
- hallway display switches to entrance camera
- mobile hub receives a notification
- recording flag is written to NAS workflow metadata

## 7. Suggested MVP Scope

Phase 1 should prove the architecture with a tight vertical slice:

- topology management for rooms, screens, hosts, NAS nodes, and smart devices
- realtime online status
- one screen command channel
- one source assignment flow
- one MQTT-based device adapter
- one automation rule chain

## 8. Recommended Delivery Order

1. define shared domain types and IDs
2. build core API with topology CRUD
3. add realtime channel and screen registration
4. add device gateway with MQTT ingest
5. add stream orchestration metadata and command dispatch
6. layer in rule execution and scene management
