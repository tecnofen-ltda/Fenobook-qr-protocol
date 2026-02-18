import { decodeV1 } from "./v1/decode";
import { encodeV1, QRPayload } from "./v1/encode";
import { PROTOCOL_VERSION } from "./v1/encode";

export function decodeQR(bytes: Uint8Array): QRPayload {
  if (bytes.length === 0) {
    throw new Error("Empty QR data");
  }

  const version = bytes[0];

  switch (version) {
    case PROTOCOL_VERSION:
      return decodeV1(bytes);

    default:
      throw new Error(`Unsupported QR version: ${version}`);
  }
}

export function encodeQR(payload: any) {
  return encodeV1(payload);
}