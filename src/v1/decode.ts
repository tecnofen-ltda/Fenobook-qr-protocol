import { bytesToUuid } from "../utils/bytes";

export function decodeV1(data: Uint8Array) {
  const type = data[1];

  if (type === 1) {
    const uuidBytes = data.slice(2, 18);
    const sectionId = bytesToUuid(uuidBytes).value;

    const row = (data[18] << 8) | data[19];
    const column = (data[20] << 8) | data[21];

    return {
      version: 1,
      type: "CELL",
      sectionId,
      row,
      column,
    };
  }

  if (type === 2) {
    const token = data.slice(2, 34);

    return {
      version: 1,
      type: "REGISTER_DEVICE",
      token,
    };
  }

  throw new Error("Type v1 not supported");
}
