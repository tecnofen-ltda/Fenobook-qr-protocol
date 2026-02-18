import { uuidToBytes } from "../utils/bytes";

export const PROTOCOL_VERSION = 1 as const;

export type QRType = "CELL" | "REGISTER_DEVICE";

export interface CellPayload {
  type: "CELL";
  sectionId: string; // uuid
  row: number;
  column: number;
}

export interface RegisterPayload {
  type: "REGISTER_DEVICE";
  token: Uint8Array; // 32 bytes
}

export type QRPayload = CellPayload | RegisterPayload;

export function encodeV1(payload: QRPayload): Uint8Array {
  const bytes: number[] = [];

  // versión
  bytes.push(PROTOCOL_VERSION);

  if (payload.type === "CELL") {
    bytes.push(1); // type id

    const uuidBytes = uuidToBytes(payload.sectionId);
    bytes.push(...uuidBytes);

    bytes.push(payload.row >> 8, payload.row & 0xff);
    bytes.push(payload.column >> 8, payload.column & 0xff);
  }

  if (payload.type === "REGISTER_DEVICE") {
    bytes.push(2); // type id
    bytes.push(...payload.token);
  }

  return new Uint8Array(bytes);
}
