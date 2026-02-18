export declare function decodeQR(data: Uint8Array): {
    version: number;
    type: string;
    sectionId: string;
    row: number;
    column: number;
    token?: undefined;
} | {
    version: number;
    type: string;
    token: Uint8Array<ArrayBuffer>;
    sectionId?: undefined;
    row?: undefined;
    column?: undefined;
};
export declare function encodeQR(payload: any): Uint8Array<ArrayBufferLike>;
