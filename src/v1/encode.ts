import { uuidToBytes } from "../utils/bytes";

export const PROTOCOL_VERSION = 1 as const;

export enum QRType {
  READ = 1,
  REGISTER = 2,
}

export enum QRObject {
  CELL = 1,
  DEVICE = 2,
}

export interface ReadCellPayload {
  type: QRType.READ;
  object: QRObject.CELL;
  sectionId: string;
  row: number;
  column: number;
}

export interface RegisterDevicePayload {
  type: QRType.REGISTER;
  object: QRObject.DEVICE;
  token: Uint8Array; // 32 bytes
}

export type QRPayload =
  | ReadCellPayload
  | RegisterDevicePayload;

export function encodeV1(payload: QRPayload): Uint8Array {
  const bytes: number[] = [];

  bytes.push(PROTOCOL_VERSION);
  bytes.push(payload.type);
  bytes.push(payload.object);

  switch (payload.type) {
    case QRType.READ:
      switch (payload.object) {
        case QRObject.CELL: {
          const uuidBytes = uuidToBytes(payload.sectionId);
          bytes.push(...uuidBytes);
          bytes.push(payload.row >> 8, payload.row & 0xff);
          bytes.push(payload.column >> 8, payload.column & 0xff);
          break;
        }

        default:
          throw new Error("Unsupported READ object");
      }
      break;

    case QRType.REGISTER:
      switch (payload.object) {
        case QRObject.DEVICE:
          if (payload.token.length !== 32) {
            throw new Error("REGISTER DEVICE token must be 32 bytes");
          }
          bytes.push(...payload.token);
          break;

        default:
          throw new Error("Unsupported REGISTER object");
      }
      break;

    default:
      throw new Error("Unsupported QR type");
  }

  return new Uint8Array(bytes);
}