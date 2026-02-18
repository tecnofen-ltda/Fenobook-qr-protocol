export declare const PROTOCOL_VERSION: 1;
export type QRType = "CELL" | "REGISTER";
export interface CellPayload {
    type: "CELL";
    sectionId: string;
    row: number;
    column: number;
}
export interface RegisterPayload {
    type: "REGISTER";
    token: Uint8Array;
}
export type QRPayload = CellPayload | RegisterPayload;
export declare function encodeV1(payload: QRPayload): Uint8Array;
