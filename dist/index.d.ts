import { QRPayload } from "./v1/encode";
export declare function decodeQR(bytes: Uint8Array): QRPayload;
export declare function encodeQR(payload: any): Uint8Array<ArrayBufferLike>;
