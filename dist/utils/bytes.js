export function uuidToBytes(uuid) {
    const hex = uuid.replace(/-/g, "");
    if (hex.length !== 32) {
        throw new Error("UUID inválido");
    }
    const bytes = new Uint8Array(16);
    for (let i = 0; i < 16; i++) {
        bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
    }
    return bytes;
}
export function bytesToUuid(bytes) {
    const hex = Array.from(bytes)
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
    const uuid = hex.slice(0, 8) + "-" +
        hex.slice(8, 12) + "-" +
        hex.slice(12, 16) + "-" +
        hex.slice(16, 20) + "-" +
        hex.slice(20);
    return { value: uuid, bytesRead: 16 };
}
