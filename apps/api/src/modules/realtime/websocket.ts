import { createHash } from "node:crypto";
import type { IncomingMessage } from "node:http";
import type { Duplex } from "node:stream";

const WS_MAGIC = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

export interface WebSocketPeer {
  sendText(message: string): void;
  close(): void;
}

export function acceptWebSocket(
  request: IncomingMessage,
  socket: Duplex,
  onMessage: (message: string, peer: WebSocketPeer) => void,
  onClose: (peer: WebSocketPeer) => void
) {
  const key = request.headers["sec-websocket-key"];
  if (typeof key !== "string") {
    socket.destroy();
    return;
  }

  const acceptKey = createHash("sha1").update(key + WS_MAGIC).digest("base64");
  const headers = [
    "HTTP/1.1 101 Switching Protocols",
    "Upgrade: websocket",
    "Connection: Upgrade",
    `Sec-WebSocket-Accept: ${acceptKey}`,
    "\r\n"
  ];

  socket.write(headers.join("\r\n"));

  const peer: WebSocketPeer = {
    sendText(message) {
      sendTextFrame(socket, message);
    },
    close() {
      socket.end();
    }
  };

  socket.on("data", (buffer: Buffer) => {
    const payload = decodeTextFrame(buffer);
    if (payload !== null) {
      onMessage(payload, peer);
    }
  });

  socket.on("close", () => onClose(peer));
  socket.on("end", () => onClose(peer));
  socket.on("error", () => onClose(peer));
}

function decodeTextFrame(buffer: Buffer): string | null {
  if (buffer.length < 6) {
    return null;
  }

  const opcode = buffer.readUInt8(0) & 0x0f;
  if (opcode === 0x8) {
    return null;
  }

  const secondByte = buffer.readUInt8(1);
  const masked = (secondByte & 0x80) !== 0;
  let payloadLength = secondByte & 0x7f;
  let offset = 2;

  if (payloadLength === 126) {
    if (buffer.length < 8) {
      return null;
    }
    payloadLength = buffer.readUInt16BE(offset);
    offset += 2;
  }

  if (!masked) {
    return null;
  }

  const mask = buffer.subarray(offset, offset + 4);
  offset += 4;
  const payload = buffer.subarray(offset, offset + payloadLength);

  if (mask.length !== 4 || payload.length !== payloadLength) {
    return null;
  }

  const decoded = Buffer.alloc(payload.length);

  for (let index = 0; index < payload.length; index += 1) {
    decoded[index] = payload.readUInt8(index) ^ mask.readUInt8(index % 4);
  }

  return decoded.toString("utf-8");
}

function sendTextFrame(socket: Duplex, message: string) {
  const payload = Buffer.from(message, "utf-8");
  const header =
    payload.length < 126
      ? Buffer.from([0x81, payload.length])
      : Buffer.from([0x81, 126, (payload.length >> 8) & 0xff, payload.length & 0xff]);

  socket.write(Buffer.concat([header, payload]));
}
