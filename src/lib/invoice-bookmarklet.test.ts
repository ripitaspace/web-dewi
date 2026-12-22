import { describe, expect, it } from "vitest";
import {
  createInvoiceBookmarkletSource,
  createInvoiceBookmarkletUrl,
  INVOICE_BOOKMARKLET_URL,
} from "./invoice-bookmarklet";

type FakeRow = {
  querySelectorAll: (selector: string) => unknown[];
  querySelector: (selector: string) => unknown;
};

function withholdingSlipRow(withholdingSlipNumber: string, onClick: () => void, visible = true): FakeRow {
  const label = { textContent: "Nomor Pemotongan" };
  const cell = {
    textContent: `Nomor Pemotongan ${withholdingSlipNumber}`,
    querySelector: (selector: string) => selector === ".p-column-title" ? label : null,
  };
  const button = {
    isConnected: true,
    disabled: false,
    getClientRects: () => visible ? [{}] : [],
    getAttribute: () => null,
    click: onClick,
  };

  return {
    querySelectorAll: (selector) => selector === "td" ? [cell] : [],
    querySelector: (selector) => selector === '[id="DownloadButton"]' ? button : null,
  };
}

async function runBookmarklet(getRows: () => FakeRow[], kind: "invoice" | "withholding-slip" = "invoice") {
  const alerts: string[] = [];
  const windowLike: Record<string, unknown> = {};
  const execute = new Function("window", "document", "getComputedStyle", "alert", "setTimeout", `return ${createInvoiceBookmarkletSource(kind)}`);

  await execute(
    windowLike,
    { querySelectorAll: () => getRows() },
    () => ({ visibility: "visible", display: "block" }),
    (message: string) => alerts.push(message),
    (callback: () => void) => { callback(); return 0; },
  );

  return { alerts, windowLike };
}

describe("invoice bookmarklet", () => {
  it("includes the new table adapter and smart rename controls", () => {
    const source = createInvoiceBookmarkletSource();

    expect(source).toContain('Ekspor ke PDF');
    expect(source).toContain('Auto Rename');
    expect(source).toContain('WP aktif berubah');
    expect(() => new Function(source)).not.toThrow();
  });

  it("encodes the readable source as a single-line bookmarklet", () => {
    const url = createInvoiceBookmarkletUrl();

    expect(url.startsWith("javascript:")).toBe(true);
    expect(url).not.toContain("\n");
    expect(decodeURIComponent(url.slice("javascript:".length))).toBe(createInvoiceBookmarkletSource());
    expect(decodeURIComponent(INVOICE_BOOKMARKLET_URL.slice("javascript:".length))).toContain("Auto Rename");
  });

  it("formats FPK and FPM filenames and rejects incomplete metadata", () => {
    const source = createInvoiceBookmarkletSource();
    const start = source.indexOf("const RipitaRename=");
    const end = source.indexOf("\n(function(){", start);
    expect(start).toBeGreaterThanOrEqual(0);
    expect(end).toBeGreaterThan(start);
    const rename = new Function(`${source.slice(start, end)}; return RipitaRename;`)();
    const wp = { name: "WP Contoh", id: "1234567890123456" };
    const row = { number: "1234567890123456", date: "22/12/2026", buyer: "Pembeli PT", seller: "", kind: "FPK", reference: "INV-1" };
    expect(rename.filename(row, wp, 1)).toBe("FPK001_20261222_PEMBELI PT_(WP CONTOH)_1234567890123456_INV 1.pdf");
    expect(rename.filename({ ...row, kind: "FPM", buyer: "", seller: "Penjual" }, wp, 2)).toContain("FPM002_20261222_PENJUAL_");
    expect(rename.filename({ ...row, date: "31/02/2026" }, wp, 1)).toBeNull();
  });

  it("configures bukti potong for the Coretax table wrapper and Nomor Pemotongan", () => {
    const source = createInvoiceBookmarkletSource("withholding-slip");
    const url = createInvoiceBookmarkletUrl("withholding-slip");

    expect(source).toContain('const TABLE_SELECTOR = ".p-datatable-wrapper table";');
    expect(source).toContain('const INVOICE_LABEL = "Nomor Pemotongan";');
    expect(source).toContain('const CLICK_DELAY_MS = 2000;');
    expect(source).toContain('[id="DownloadButton"]');
    expect(decodeURIComponent(url.slice("javascript:".length))).toBe(source);
  });

  it("rechecks rerendered bukti potong rows and clicks each Nomor Pemotongan once", async () => {
    const clicked: string[] = [];
    let rows: FakeRow[] = [];
    const clickFirst = () => {
      clicked.push("2605C58O6");
      rows = [
        withholdingSlipRow("2605C58O6", () => clicked.push("duplicate")),
        withholdingSlipRow("2605C58O7", () => clicked.push("2605C58O7")),
      ];
    };
    rows = [withholdingSlipRow("2605C58O6", clickFirst)];

    const result = await runBookmarklet(() => rows, "withholding-slip");

    expect(clicked).toEqual(["2605C58O6", "2605C58O7"]);
    expect(result.alerts.at(-1)).toContain("Tombol dipicu: 2");
    expect(result.windowLike.__ripitaInvoiceDownloadRunning).toBeUndefined();
  });
});
