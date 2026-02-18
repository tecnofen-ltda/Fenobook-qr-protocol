import { decodeV1 } from "./v1/decode";
import { encodeV1 } from "./v1/encode";

export function decodeQR(data: Uint8Array) {
  const version = data[0];

  if (version === 1) {
    return decodeV1(data);
  }

  throw new Error("Not supported version");
}

export function encodeQR(payload: any) {
  return encodeV1(payload);
}