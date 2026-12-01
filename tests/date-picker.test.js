import { afterEach, describe, expect, it } from "vitest";
import DatePicker from "../packages/core/src/components/date-picker.js";

afterEach(() => { document.body.innerHTML = ""; });

describe("DatePicker", () => {
  function mount() {
    const root = document.createElement("div");
    root.className = "rai-date-picker";
    root.dataset.min = "2026-12-01";
    root.dataset.max = "2027-12-31";
    root.dataset.disabledDates = '["2026-12-25"]';
    root.dataset.displayFormat = "d/m/Y";
    root.innerHTML = '<input data-rai-date-picker-input readonly><button type="button" data-rai-date-picker-toggle>Open</button><div data-rai-date-picker-calendar hidden><button type="button" data-rai-date-picker-prev>Previous</button><select data-rai-date-picker-month></select><select data-rai-date-picker-year></select><button type="button" data-rai-date-picker-next>Next</button><div data-rai-date-picker-days></div><button type="button" data-rai-date-picker-clear>Clear</button><button type="button" data-rai-date-picker-today>Today</button></div>';
    document.body.append(root);
    return { root, picker: new DatePicker(root) };
  }

  it("renders the calendar and opens on toggle", () => {
    const { root, picker } = mount();
    expect(root.querySelectorAll("[data-date]")).toHaveLength(42);
    root.querySelector("[data-rai-date-picker-toggle]").click();
    expect(root.querySelector("[data-rai-date-picker-calendar]").hidden).toBe(false);
    expect(root.querySelector("[data-rai-date-picker-input]").getAttribute("aria-expanded")).toBe("true");
    picker.destroy();
  });

  it("honors min, max, and disabled dates and emits selected value", () => {
    const { root, picker } = mount();
    picker.view = new Date(2026, 11, 1);
    picker.render();
    expect(root.querySelector('[data-date="2026-12-25"]').disabled).toBe(true);
    expect(root.querySelector('[data-date="2026-11-30"]').disabled).toBe(true);
    root.querySelector('[data-date="2026-12-10"]').click();
    expect(picker.getValue()).toBe("2026-12-10");
    expect(root.querySelector("[data-rai-date-picker-input]").value).toBe("10/12/2026");
    picker.destroy();
  });

  it("clears the selected date", () => {
    const { root, picker } = mount();
    picker.setDate(new Date(2026, 11, 10));
    root.querySelector("[data-rai-date-picker-clear]").click();
    expect(picker.getValue()).toBe("");
    expect(root.querySelector("[data-rai-date-picker-input]").value).toBe("");
    picker.destroy();
  });
});