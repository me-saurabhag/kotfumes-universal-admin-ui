import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Router } from "../packages/core/src/router/router.js";

describe("Router Page/Behaviour lifecycle contract", () => {
  let root;
  let router;
  let calls;
  class SamplePage {
    constructor(context) { this.context = context; calls.push("construct-page"); }
    render() { calls.push("render"); const node = document.createElement("main"); node.id = "sample-page"; return node; }
    destroy() { calls.push("destroy-page"); }
  }
  class SampleBehaviour {
    constructor(page, context) { this.page = page; this.context = context; calls.push("construct-behaviour"); }
    mount() { calls.push("mount"); }
    destroy() { calls.push("destroy-behaviour"); }
  }
  beforeEach(() => {
    calls = [];
    root = document.createElement("div");
    document.body.append(root);
    router = new Router({ root, onError: vi.fn() });
    router.register({ path: "/sample/:id", page: SamplePage, behaviour: SampleBehaviour });
  });
  afterEach(() => { router.stop(); root.remove(); });
  it("renders, attaches, mounts and exposes route parameters", async () => {
    await expect(router.navigate("/sample/42")).resolves.toBe(true);
    expect(root.querySelector("#sample-page")).not.toBeNull();
    expect(router.current.route.params.id).toBe("42");
    expect(calls).toEqual(["construct-page", "render", "construct-behaviour", "mount"]);
  });
  it("destroys behaviour before page when navigating away", async () => {
    await router.navigate("/sample/42");
    await router.navigate("/sample/43");
    expect(calls.slice(4, 6)).toEqual(["destroy-behaviour", "destroy-page"]);
  });
  it("rejects duplicate routes", () => {
    expect(() => router.register({ path: "/sample/:id", page: SamplePage })).toThrow(/already registered/);
  });
});
