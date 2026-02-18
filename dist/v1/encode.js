import { uuidToBytes } from "../utils/bytes";
export const PROTOCOL_VERSION = 1;
export var QRType;
(function (QRType) {
    QRType[QRType["READ"] = 1] = "READ";
    QRType[QRType["REGISTER"] = 2] = "REGISTER";
})(QRType || (QRType = {}));
export var QRObject;
(function (QRObject) {
    QRObject[QRObject["CELL"] = 1] = "CELL";
    QRObject[QRObject["DEVICE"] = 2] = "DEVICE";
})(QRObject || (QRObject = {}));
export function encodeV1(payload) {
    const bytes = [];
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
