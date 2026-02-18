export declare function toBase64Url(bytes: Uint8Array): string;
export declare function base64UrlToBytes(base64Url: string): Uint8Array;
export declare function uuidToBytes(uuid: string): Uint8Array;
export declare function bytesToUuid(bytes: Uint8Array): {
    value: string;
    bytesRead: number;
};
