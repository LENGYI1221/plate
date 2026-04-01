export interface EnvConfig {
  readonly nodeEnv: string;
  readonly port: number;
  readonly host: string;
  readonly appName: string;
  readonly apiPrefix: string;
}

export function createEnvConfig(env: NodeJS.ProcessEnv = process.env): EnvConfig {
  return {
    nodeEnv: env.NODE_ENV ?? "development",
    port: toPort(env.PORT),
    host: env.HOST ?? "127.0.0.1",
    appName: env.APP_NAME ?? "plate-api",
    apiPrefix: env.API_PREFIX ?? "/api/v1"
  };
}

function toPort(value: string | undefined): number {
  if (!value) {
    return 4010;
  }

  const port = Number(value);
  if (!Number.isInteger(port) || port <= 0) {
    return 4010;
  }

  return port;
}
