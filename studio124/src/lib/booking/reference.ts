/**
 * Booking references and Belgian structured communications ("communication structurée", OGM/VCS):
 * +++123/4567/89012+++ — 10 digits followed by a 2-digit mod-97 check. Banks reject a wrong check,
 * and the studio can match each incoming transfer to its booking without reading free text.
 */

/** Customer-facing reference, e.g. "S124-0042". */
export function bookingReference(seq: number): string {
  return `S124-${String(seq).padStart(4, "0")}`;
}

export function structuredCommunication(seq: number): string {
  if (!Number.isInteger(seq) || seq < 1 || seq > 9_999_999) throw new RangeError(`Invalid sequence ${seq}`);
  const base = `124${String(seq).padStart(7, "0")}`;
  const check = Number(base) % 97 || 97;
  const digits = `${base}${String(check).padStart(2, "0")}`;
  return `+++${digits.slice(0, 3)}/${digits.slice(3, 7)}/${digits.slice(7)}+++`;
}

export function isValidStructuredCommunication(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 12) return false;
  const check = Number(digits.slice(0, 10)) % 97 || 97;
  return check === Number(digits.slice(10));
}

/**
 * EPC069-12 "SEPA credit transfer" QR payload, read by Belgian banking apps (Payconiq-style scan to pay).
 * The structured communication goes in the unstructured remittance line, which Belgian banks accept.
 */
export function epcPayload(input: {
  bic?: string;
  holder: string;
  iban: string;
  amountCents: number;
  communication: string;
}): string {
  return [
    "BCD",
    "002",
    "1",
    "SCT",
    (input.bic ?? "").replace(/\s/g, ""),
    input.holder.slice(0, 70),
    input.iban.replace(/\s/g, "").toUpperCase(),
    `EUR${(input.amountCents / 100).toFixed(2)}`,
    "",
    "",
    input.communication,
  ].join("\n");
}

/** IBAN mod-97 check, so a typo in the environment doesn't reach customers. */
export function isValidIban(value: string): boolean {
  const iban = value.replace(/\s/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const ch of rearranged) {
    const n = ch >= "A" ? String(ch.charCodeAt(0) - 55) : ch;
    for (const d of n) remainder = (remainder * 10 + Number(d)) % 97;
  }
  return remainder === 1;
}
