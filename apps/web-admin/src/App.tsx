import type { Device, Host, NasNode, Room, Screen } from "@plate/shared";

import { useDashboardData } from "./hooks/use-dashboard-data";
import { EntityList } from "./components/entity-list";
import { SectionCard } from "./components/section-card";
import { StatCard } from "./components/stat-card";
import { StatusPill } from "./components/status-pill";

export function App() {
  const { status, data, errorMessage } = useDashboardData();

  if (status === "loading" || status === "idle") {
    return (
      <main className="app-shell">
        <div className="hero">
          <p className="hero__eyebrow">Plate Console</p>
          <h1>Loading home topology…</h1>
          <p>Connecting to the local orchestration API and collecting the latest room, screen, host, and device state.</p>
        </div>
      </main>
    );
  }

  if (status === "error" || !data) {
    return (
      <main className="app-shell">
        <div className="hero">
          <p className="hero__eyebrow">Plate Console</p>
          <h1>Admin dashboard unavailable</h1>
          <p>{errorMessage ?? "The dashboard could not load data from the API."}</p>
          <p className="hero__hint">Make sure the API is running on `http://127.0.0.1:4010` and refresh this page.</p>
        </div>
      </main>
    );
  }

  const connectedScreenIds = new Set(data.connectedScreens.map((item) => item.screenId));

  return (
    <main className="app-shell">
      <header className="hero">
        <div>
          <p className="hero__eyebrow">Plate Console</p>
          <h1>Household Orchestration Overview</h1>
          <p>
            A single control surface for rooms, screens, hosts, NAS nodes, and device state. This first view helps
            you understand what exists in the home and what is currently connected.
          </p>
        </div>
        <div className="hero__panel">
          <span className="hero__dot" />
          <div>
            <strong>Local API connected</strong>
            <p>Polling topology data every 10 seconds.</p>
          </div>
        </div>
      </header>

      <section className="stats-grid">
        <StatCard label="Homes" value={data.overview.summary.homes} accent="#dd6b20" />
        <StatCard label="Rooms" value={data.overview.summary.rooms} accent="#0f766e" />
        <StatCard label="Screens" value={data.overview.summary.screens} accent="#2563eb" />
        <StatCard label="Hosts" value={data.overview.summary.hosts} accent="#c2410c" />
        <StatCard label="Devices" value={data.overview.summary.devices} accent="#15803d" />
        <StatCard label="NAS Nodes" value={data.overview.summary.nasNodes} accent="#7c3aed" />
      </section>

      <section className="content-grid">
        <SectionCard title="Room Map" eyebrow="Space Domain">
          <EntityList
            items={data.overview.rooms}
            getKey={(room) => room.id}
            renderTitle={(room) => room.name}
            renderMeta={(room) => (
              <>
                <span>{summarizeRoom(room, data.screens, data.hosts, data.devices)}</span>
                <span className="entity-row__id">{room.id}</span>
              </>
            )}
            renderBadge={(room) => <StatusPill tone="blue">{room.status}</StatusPill>}
          />
        </SectionCard>

        <SectionCard
          title="Screen Fleet"
          eyebrow="Display Layer"
          aside={<StatusPill tone="green">{`${data.connectedScreens.length} live clients`}</StatusPill>}
        >
          <EntityList
            items={data.screens}
            getKey={(screen) => screen.id}
            renderTitle={(screen) => screen.name}
            renderMeta={(screen) => (
              <>
                <span>{screen.endpointType}</span>
                <span>{screen.supportedModes.join(" / ")}</span>
              </>
            )}
            renderBadge={(screen) => (
              <StatusPill tone={connectedScreenIds.has(screen.id) ? "green" : "amber"}>
                {connectedScreenIds.has(screen.id) ? "connected" : screen.status}
              </StatusPill>
            )}
          />
        </SectionCard>

        <SectionCard title="Host Inventory" eyebrow="Signal Sources">
          <EntityList
            items={data.hosts}
            getKey={(host) => host.id}
            renderTitle={(host) => host.name}
            renderMeta={(host) => (
              <>
                <span>{host.role}</span>
                <span>{host.signalOutputs.join(", ")}</span>
              </>
            )}
            renderBadge={(host) => <StatusPill tone="slate">{host.status}</StatusPill>}
          />
        </SectionCard>

        <SectionCard title="Device Activity" eyebrow="Smart Home">
          <EntityList
            items={data.devices}
            getKey={(device) => device.id}
            renderTitle={(device) => device.name}
            renderMeta={(device) => (
              <>
                <span>{device.category}</span>
                <span>{device.protocol}</span>
                <span>{device.capabilities.join(", ")}</span>
              </>
            )}
            renderBadge={(device) => <StatusPill tone={device.status === "online" ? "green" : "amber"}>{device.status}</StatusPill>}
          />
        </SectionCard>

        <SectionCard title="NAS Layer" eyebrow="Storage">
          <EntityList
            items={data.nasNodes}
            getKey={(nasNode) => nasNode.id}
            renderTitle={(nasNode) => nasNode.name}
            renderMeta={(nasNode) => (
              <>
                <span>{nasNode.role}</span>
                <span>{nasNode.mounts.join(", ")}</span>
              </>
            )}
            renderBadge={(nasNode) => <StatusPill tone="blue">{nasNode.status}</StatusPill>}
          />
        </SectionCard>

        <SectionCard title="Realtime Clients" eyebrow="WebSocket Gateway">
          {data.connectedScreens.length === 0 ? (
            <div className="empty-state">
              <p>No screen clients are connected yet.</p>
              <p>Once a display endpoint registers over WebSocket, it will appear here with heartbeat status.</p>
            </div>
          ) : (
            <EntityList
              items={data.connectedScreens}
              getKey={(client) => client.connectionId}
              renderTitle={(client) => client.clientName}
              renderMeta={(client) => (
                <>
                  <span>{client.screenId}</span>
                  <span>Heartbeat: {formatTime(client.lastHeartbeatAt)}</span>
                  <span>{client.capabilities.join(", ")}</span>
                </>
              )}
              renderBadge={() => <StatusPill tone="green">online</StatusPill>}
            />
          )}
        </SectionCard>
      </section>
    </main>
  );
}

function summarizeRoom(room: Room, screens: Screen[], hosts: Host[], devices: Device[]) {
  const roomScreens = screens.filter((item) => item.roomId === room.id).length;
  const roomHosts = hosts.filter((item) => item.roomId === room.id).length;
  const roomDevices = devices.filter((item) => item.roomId === room.id).length;

  return `${roomScreens} screens · ${roomHosts} hosts · ${roomDevices} devices`;
}

function formatTime(value: string) {
  return new Date(value).toLocaleString();
}
