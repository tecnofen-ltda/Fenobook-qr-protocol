import { encodeQR, decodeQR } from "./index";
const encoded = encodeQR({
    type: "CELL",
    sectionId: "550e8400-e29b-41d4-a716-446655440000",
    row: 3,
    column: 5,
});
console.log("Encoded:", encoded);
const decoded = decodeQR(encoded);
console.log("Decoded:", decoded);
