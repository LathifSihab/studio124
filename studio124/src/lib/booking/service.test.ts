import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { BookingRequest } from "./schema";

// Server-only modules, replaced for Node: emails run immediately and print to the console.
vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ after: (task: () => unknown) => void task() }));

const dir = mkdtempSync(path.join(tmpdir(), "s124-"));
let file = "";
vi.mock("./store", async () => {
  const { createFileStore } = await import("./store/file");
  return { getStore: async () => createFileStore(file) };
});

const service = await import("./service");
const { getStore } = await import("./store");

const NOW = new Date("2026-12-11T09:00:00Z").getTime(); // Friday 10:00 Brussels

const request: BookingRequest = {
  service: "location",
  hours: 3,
  technician: false,
  date: "2026-12-18",
  startHour: 14,
  projectType: "Shooting photo",
  description: "Portraits sur fond blanc.",
  name: "Ana Test",
  email: "ana@example.com",
  phone: "0472 00 00 00",
  acceptTerms: true,
};

beforeEach(() => {
  file = path.join(dir, `${Math.random().toString(36).slice(2)}.json`);
  vi.spyOn(console, "info").mockImplementation(() => {});
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe("booking workflow", () => {
  it("creates a request with a server-side price and a working tracking link", async () => {
    const result = await service.createRequest(request, NOW);
    if (!result.ok) throw new Error(result.reason);
    expect(result.booking).toMatchObject({ reference: "S124-0001", status: "pending", quoteTotal: 150_00 });
    const token = new URL(result.trackingPath, "http://x").searchParams.get("k")!;
    expect(await service.getTrackedBooking("S124-0001", token)).not.toBeNull();
    expect(await service.getTrackedBooking("S124-0001", "nope")).toBeNull();
  });

  it("refuses an overlapping request and re-checks the rules server-side", async () => {
    expect((await service.createRequest(request, NOW)).ok).toBe(true);
    expect(await service.createRequest({ ...request, startHour: 16 }, NOW)).toEqual({ ok: false, reason: "taken" });
    expect(await service.createRequest({ ...request, startHour: 17 }, NOW)).toMatchObject({ ok: true });
    expect(await service.createRequest({ ...request, date: "2026-12-11", startHour: 11 }, NOW)).toEqual({
      ok: false,
      reason: "too-soon",
    });
  });

  it("goes pending → awaiting payment → confirmed, sending an email each time", async () => {
    const created = await service.createRequest(request, NOW);
    if (!created.ok) throw new Error();
    const validated = await service.validateRequest(created.booking.id, 140_00, "Remise fidélité.");
    expect(validated).toMatchObject({ ok: true, booking: { status: "awaiting_payment", finalAmount: 140_00 } });
    // Can't validate twice.
    expect((await service.validateRequest(created.booking.id, 100_00, null)).ok).toBe(false);
    const paid = await service.markPaid(created.booking.id);
    expect(paid).toMatchObject({ ok: true, booking: { status: "confirmed", finalAmount: 140_00 } });

    const subjects = vi.mocked(console.info).mock.calls.map((c) => String(c[0]).split("\n").find((l) => l.startsWith("Objet")));
    expect(subjects).toEqual([
      "Objet : Demande reçue — S124-0001",
      expect.stringContaining("Objet : Nouvelle demande S124-0001"),
      "Objet : Votre réservation est validée — paiement S124-0001",
      "Objet : Réservation confirmée — S124-0001",
    ]);
  });

  it("frees the slot when a request is rejected or its payment expires", async () => {
    const first = await service.createRequest(request, NOW);
    if (!first.ok) throw new Error();
    await service.rejectRequest(first.booking.id, null);
    const second = await service.createRequest(request, NOW);
    if (!second.ok) throw new Error();
    await service.validateRequest(second.booking.id, 150_00, null);

    // 25 hours later the transfer still hasn't arrived.
    const store = await getStore();
    const expired = await store.expireOverdue(new Date(Date.now() + 25 * 3_600_000));
    expect(expired.map((b) => b.reference)).toEqual(["S124-0002"]);
    expect((await service.createRequest(request, NOW)).ok).toBe(true);
  });

  it("lets the studio block time, but not over an existing booking", async () => {
    expect((await service.createRequest(request, NOW)).ok).toBe(true);
    expect(await service.createBlock({ date: "2026-12-18", startHour: 15, hours: 2, name: "Entretien", note: null })).toMatchObject({
      ok: false,
    });
    expect(await service.createBlock({ date: "2026-12-18", startHour: 8, hours: 2, name: "Téléphone", note: null })).toMatchObject({
      ok: true,
      booking: { kind: "block", status: "confirmed" },
    });
  });
});
