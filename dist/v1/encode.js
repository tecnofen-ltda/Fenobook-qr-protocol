import { uuidToBytes } from "../utils/bytes";
export const PROTOCOL_VERSION = 1;
export function encodeV1(payload) {
    const bytes = [];
    // versión
    bytes.push(PROTOCOL_VERSION);
    if (payload.type === "CELL") {
        bytes.push(1); // type id
        const uuidBytes = uuidToBytes(payload.sectionId);
        bytes.push(...uuidBytes);
        bytes.push(payload.row >> 8, payload.row & 0xff);
        bytes.push(payload.column >> 8, payload.column & 0xff);
    }
    if (payload.type === "REGISTER") {
        bytes.push(2); // type id
        bytes.push(...payload.token);
    }
    return new Uint8Array(bytes);
}
