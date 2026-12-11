import { describe, expect, it } from "vitest";
import { checkSession, slotsForDay, touchesNight } from "./availability";
import { quote } from "./pricing";
import {
  bookingReference,
  epcPayload,
  isValidIban,
  isValidStructuredCommunication,
  structuredCommunication,
} from "./reference";
import { validateStep } from "./schema";
import { addDays, fromLocal, toLocal, weekdayIndex } from "./time";

const at = (iso: string) => new Date(iso).getTime();

describe("Brussels time", () => {
  it("converts local hours to UTC in winter and summer", () => {
    expect(fromLocal("2026-12-14", 10)?.toISOString()).toBe("2026-12-14T09:00:00.000Z");
    expect(fromLocal("2026-07-14", 10)?.toISOString()).toBe("2026-07-14T08:00:00.000Z");
  });

  it("returns null for the hour skipped when clocks go forward", () => {
    // 29 March 2026: 02:00 jumps to 03:00.
    expect(fromLocal("2026-03-29", 2)).toBeNull();
    expect(fromLocal("2026-03-29", 3)?.toISOString()).toBe("2026-03-29T01:00:00.000Z");
  });

  it("round-trips through toLocal", () => {
    expect(toLocal(fromLocal("2026-10-25", 1)!)).toMatchObject({ date: "2026-10-25", hour: 1 });
    expect(toLocal(at("2026-12-31T23:30:00Z"))).toMatchObject({ date: "2027-01-01", hour: 0, minute: 30 });
  });

  it("does calendar arithmetic", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(weekdayIndex("2026-12-14")).toBe(0); // Monday
    expect(fromLocal("2026-02-30", 10)).toBeNull();
  });
});

describe("pricing", () => {
  const now = at("2026-12-11T10:00:00Z");

  it("charges the hourly rate per hour", () => {
    expect(quote({ service: "location", hours: 3, technician: false }, now).total).toBe(150_00);
  });

  it("adds the technician per hour", () => {
    const q = quote({ service: "shooting", hours: 2, technician: true }, now);
    expect(q.total).toBe(500_00 + 70_00);
    expect(q.lines).toHaveLength(2);
  });

  it("adds the rush fee only within 24 h", () => {
    const soon = quote({ service: "location", hours: 2, technician: false, start: new Date(now + 5 * 3_600_000) }, now);
    expect(soon.rush).toBe(true);
    expect(soon.total).toBe(100_00 + 15_00);
    const later = quote({ service: "location", hours: 2, technician: false, start: new Date(now + 30 * 3_600_000) }, now);
    expect(later.rush).toBe(false);
  });
});

describe("availability", () => {
  const now = at("2026-12-11T09:00:00Z"); // Friday 10:00 in Brussels

  it("detects sessions touching 20:00–08:00", () => {
    expect(touchesNight(10, 4)).toBe(false);
    expect(touchesNight(17, 3)).toBe(false); // 17–20
    expect(touchesNight(18, 3)).toBe(true); // 18–21
    expect(touchesNight(6, 2)).toBe(true);
    expect(touchesNight(8, 12)).toBe(false); // 08–20
  });

  it("refuses slots inside the minimum lead time", () => {
    expect(checkSession(fromLocal("2026-12-11", 11)!, 2, now, [])).toBe("too-soon");
    expect(checkSession(fromLocal("2026-12-11", 13)!, 2, now, [])).toBe("available");
  });

  it("needs 24 h notice for night sessions", () => {
    expect(checkSession(fromLocal("2026-12-11", 19)!, 3, now, [])).toBe("night-notice");
    expect(checkSession(fromLocal("2026-12-12", 19)!, 3, now, [])).toBe("available");
  });

  it("blocks overlaps but allows back-to-back sessions", () => {
    const busy = [{ start: fromLocal("2026-12-14", 10)!.getTime(), end: fromLocal("2026-12-14", 13)!.getTime() }];
    expect(checkSession(fromLocal("2026-12-14", 8)!, 2, now, busy)).toBe("available");
    expect(checkSession(fromLocal("2026-12-14", 9)!, 2, now, busy)).toBe("taken");
    expect(checkSession(fromLocal("2026-12-14", 12)!, 2, now, busy)).toBe("taken");
    expect(checkSession(fromLocal("2026-12-14", 13)!, 2, now, busy)).toBe("available");
  });

  it("closes days past the horizon", () => {
    expect(checkSession(fromLocal("2027-06-01", 10)!, 2, now, [])).toBe("closed");
  });

  it("lists 24 start hours, one missing on the spring-forward day", () => {
    expect(slotsForDay("2026-12-14", 2, now, [])).toHaveLength(24);
    const dst = slotsForDay("2026-03-29", 2, at("2026-03-01T09:00:00Z"), []);
    expect(dst.find((s) => s.hour === 2)?.status).toBe("closed");
  });
});

describe("references", () => {
  it("builds valid structured communications", () => {
    for (const seq of [1, 42, 97, 1234, 9_999_999]) {
      const ogm = structuredCommunication(seq);
      expect(ogm).toMatch(/^\+\+\+\d{3}\/\d{4}\/\d{5}\+\+\+$/);
      expect(isValidStructuredCommunication(ogm)).toBe(true);
    }
    expect(isValidStructuredCommunication("+++124/0000/00100+++")).toBe(false);
  });

  it("pads booking references", () => {
    expect(bookingReference(42)).toBe("S124-0042");
  });

  it("validates IBANs", () => {
    expect(isValidIban("BE68 5390 0754 7034")).toBe(true);
    expect(isValidIban("BE68 5390 0754 7035")).toBe(false);
  });

  it("formats the EPC QR payload", () => {
    const payload = epcPayload({
      holder: "CEICRP ASBL",
      iban: "BE68 5390 0754 7034",
      bic: "GKCC BEBB",
      amountCents: 115_00,
      communication: "+++124/0000/04297+++",
    });
    expect(payload.split("\n")).toEqual([
      "BCD", "002", "1", "SCT", "GKCCBEBB", "CEICRP ASBL", "BE68539007547034", "EUR115.00", "", "", "+++124/0000/04297+++",
    ]);
  });
});

describe("request schema", () => {
  it("validates one step at a time", () => {
    expect(validateStep("session", { service: "location", hours: 3, technician: false })).toEqual({});
    expect(validateStep("session", { service: "location", hours: 1, technician: false })).toHaveProperty("hours");
    expect(validateStep("contact", { name: "Ana", email: "x", phone: "0472 04 05 01" })).toMatchObject({
      email: "Adresse e-mail invalide.",
      acceptTerms: expect.any(String),
    });
  });
});
