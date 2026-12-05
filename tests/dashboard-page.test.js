import { afterEach, describe, expect, it } from "vitest";
import { ComponentRegistry } from "../packages/core/src/components/component-registry.js";
import { UIStatCard } from "../packages/core/src/components/stat-card.js";
import { DashboardPage } from "../apps/demo-admin/src/pages/dashboard/dashboard-page.js";

afterEach(() => {
  document.body.replaceChildren();
});

describe("DashboardPage", () => {
  it("composes four reusable Stat Cards with Bootstrap responsive columns", () => {
    const components = new ComponentRegistry();
    components.register("stat-card", UIStatCard);
    const page = new DashboardPage({ components });
    const element = page.render();
    document.body.append(element);

    const columns = element.querySelectorAll("#dashboard-statistics > .col-12.col-sm-6.col-lg-3");
    const cards = element.querySelectorAll("article.card");

    expect(columns).toHaveLength(4);
    expect(cards).toHaveLength(4);
    expect(element.querySelector("#dashboard-stat-users")).not.toBeNull();
    expect(element.querySelector("#dashboard-stat-revenue")).not.toBeNull();

    page.destroy();
    expect(element.isConnected).toBe(false);
    expect(page.childComponents).toHaveLength(0);
  });
});
