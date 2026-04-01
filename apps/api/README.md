# `apps/api`

Core business backend skeleton.

## Current Scope

- lightweight HTTP server entrypoint
- health endpoint
- topology module with file-backed development persistence
- websocket-based screen registration and command dispatch
- modular directory layout for future domain expansion

## Current Endpoints

- `GET /health`
- `GET /api/v1/topology/overview`
- `GET /api/v1/topology/screens`
- `GET /api/v1/topology/hosts`
- `GET /api/v1/topology/devices`
- `GET /api/v1/topology/nas`
- `POST /api/v1/topology/homes`
- `PUT /api/v1/topology/homes`
- `POST /api/v1/topology/rooms`
- `PUT /api/v1/topology/rooms`
- `POST /api/v1/topology/screens`
- `PUT /api/v1/topology/screens`
- `POST /api/v1/topology/hosts`
- `PUT /api/v1/topology/hosts`
- `POST /api/v1/topology/devices`
- `PUT /api/v1/topology/devices`
- `POST /api/v1/topology/nas`
- `PUT /api/v1/topology/nas`
- `GET /api/v1/realtime/screens`
- `POST /api/v1/realtime/screens/command`
- `WS /ws`

## Planned Next Additions

- PostgreSQL-backed persistence layer
- auth and RBAC
- scene and automation modules
- screen session lifecycle APIs
