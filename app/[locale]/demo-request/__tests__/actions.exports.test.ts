import { describe, expect, it } from "vitest";

import * as demoRequestActions from "../actions";

describe("demo-request actions module", () => {
  it("exports only async functions", () => {
    const exports = Object.entries(demoRequestActions);

    expect(exports.length).toBeGreaterThan(0);

    for (const [exportName, exportValue] of exports) {
      expect(typeof exportValue, `${exportName} must be a function`).toBe(
        "function",
      );
      expect(exportValue.constructor.name, `${exportName} must be async`).toBe(
        "AsyncFunction",
      );
    }
  });
});
