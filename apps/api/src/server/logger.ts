export interface Logger {
  info(message: string, context?: Record<string, unknown>): void;
  warn(message: string, context?: Record<string, unknown>): void;
  error(message: string, context?: Record<string, unknown>): void;
}

export function createLogger(): Logger {
  return {
    info(message, context) {
      log("INFO", message, context);
    },
    warn(message, context) {
      log("WARN", message, context);
    },
    error(message, context) {
      log("ERROR", message, context);
    }
  };
}

function log(level: string, message: string, context?: Record<string, unknown>) {
  const payload = context ? ` ${JSON.stringify(context)}` : "";
  console.log(`[${level}] ${message}${payload}`);
}
