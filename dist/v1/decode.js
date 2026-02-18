import { bytesToUuid } from "../utils/bytes";
import { QRObject, QRType } from "./encode";
export function decodeV1(bytes) {
    if (bytes.length < 3) {
        throw new Error("Invalid QR length");
    }
    const version = bytes[0];
    const type = bytes[1];
    const object = bytes[2];
    let offset = 3;
    switch (type) {
        case QRType.READ:
            switch (object) {
                case QRObject.CELL: {
                    if (bytes.length !== 3 + 16 + 2 + 2) {
                        throw new Error("Invalid READ CELL length");
                    }
                    const uuidBytes = bytes.slice(offset, offset + 16);
                    offset += 16;
                    const row = (bytes[offset] << 8) | bytes[offset + 1];
                    offset += 2;
                    const column = (bytes[offset] << 8) | bytes[offset + 1];
                    offset += 2;
                    return {
                        type: QRType.READ,
                        object: QRObject.CELL,
                        sectionId: bytesToUuid(uuidBytes).value,
                        row,
                        column,
                    };
                }
                default:
                    throw new Error("Unsupported READ object");
            }
        case QRType.REGISTER:
            switch (object) {
                case QRObject.DEVICE: {
                    if (bytes.length !== 3 + 32) {
                        throw new Error("Invalid REGISTER DEVICE length");
                    }
                    const token = bytes.slice(offset, offset + 32);
                    return {
                        type: QRType.REGISTER,
                        object: QRObject.DEVICE,
                        token,
                    };
                }
                default:
                    throw new Error("Unsupported REGISTER object");
            }
        default:
            throw new Error("Unsupported QR type");
    }
}
