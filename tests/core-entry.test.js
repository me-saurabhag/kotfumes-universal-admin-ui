import { describe, expect, it } from "vitest";
import * as AdminUICore from "../packages/core/src/index.js";

describe("Admin UI Core public entry", () => {
  it("can be imported without browser globals", () => {
    expect(AdminUICore).toBeTypeOf("object");
  });
});
