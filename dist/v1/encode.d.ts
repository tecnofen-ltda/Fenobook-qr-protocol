export declare const PROTOCOL_VERSION: 1;
export declare enum QRType {
    READ = 1,
    REGISTER = 2
}
export declare enum QRObject {
    CELL = 1,
    DEVICE = 2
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
    token: Uint8Array;
}
export type QRPayload = ReadCellPayload | RegisterDevicePayload;
export declare function encodeV1(payload: QRPayload): Uint8Array;
