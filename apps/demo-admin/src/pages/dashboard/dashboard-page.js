import { UIStatCard } from "@universal-admin-ui/core";

/** Example consumer Page using Core components and Bootstrap's native grid. */
export class DashboardPage {
  constructor(context) {
    this.context = context;
    this.root = null;
    this.childComponents = [];
    this.elements = {};
  }

  render() {
    if (this.root) return this.root;

    const container = document.createElement("main");
    container.id = "dashboard-page";
    container.className = "container-fluid py-4";

    const heading = document.createElement("h1");
    heading.id = "dashboard-heading";
    heading.className = "h3 mb-4";
    heading.textContent = "Dashboard";

    const row = document.createElement("div");
    row.id = "dashboard-statistics";
    row.className = "row g-3";

    const statistics = [
      { id: "users", label: "Total Users", value: "1,250" },
      { id: "revenue", label: "Revenue", value: "₹85,000" },
      { id: "orders", label: "Orders", value: "320" },
      { id: "pending", label: "Pending Orders", value: "18" },
    ];

    for (const statistic of statistics) {
      const column = document.createElement("div");
      column.id = `dashboard-stat-${statistic.id}-column`;
      column.className = "col-12 col-sm-6 col-lg-3";

      const component = new UIStatCard({
        id: `dashboard-stat-${statistic.id}`,
        label: statistic.label,
        value: statistic.value,
      });

      this.childComponents.push(component);
      column.append(component.render());
      row.append(column);
    }

    const note = document.createElement("p");
    note.className = "text-body-secondary mt-4";
    note.textContent = "This page demonstrates Core components inside the Bootstrap responsive grid.";

    container.append(heading, row, note);
    this.root = container;
    this.elements = { heading, statistics: row };
    return container;
  }

  getElement(id) {
    return Array.from(this.root?.querySelectorAll("[id]") ?? []).find((element) => element.id === id) ?? null;
  }

  destroy() {
    for (const component of this.childComponents) component.destroy();
    this.childComponents = [];
    this.root?.remove();
    this.root = null;
    this.elements = {};
    this.context = null;
  }
}
