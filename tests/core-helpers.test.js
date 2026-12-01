import { afterEach, describe, expect, it, vi } from "vitest";
import { ViewBinding, Validation, LocationManager, Toast, Loader, FieldError, BasePage, LocationAwarePage } from "../packages/core/src/index.js";

afterEach(() => { Loader.reset(); Toast.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("Core helpers", () => {
  it("exports all shared helper classes", () => {
    for (const helper of [ViewBinding,Validation,LocationManager,Toast,Loader,FieldError,BasePage,LocationAwarePage]) expect(helper).toBeDefined();
  });
  it.skipIf(typeof document === "undefined")("reads and writes basic view values", () => {
    document.body.innerHTML = '<input id="name" value=" Alice "><input id="active" type="checkbox"><select id="roles" multiple><option value="admin">Admin</option><option value="editor">Editor</option></select>';
    const view = new ViewBinding(document);
    expect(view.getValue("name")).toBe(" Alice ");
    expect(view.setValue("name","Bob")).toBe(true);
    expect(view.getValue("name")).toBe("Bob");
    expect(view.setValue("active",true)).toBe(true);
    expect(view.getValue("active")).toBe(true);
    expect(view.setValue("roles",["admin","editor"])).toBe(true);
    expect(view.getValue("roles")).toEqual(["admin","editor"]);
  });
  it("provides explicit validation without changing prototypes until init", () => {
    expect(Validation.test("test@example.com","isValidEmail")).toBe(true);
    expect(Validation.test("bad","isValidEmail")).toBe(false);
    Validation.init();
    expect("9876543210".isValidMobile()).toBe(true);
    expect("   ".isBlank()).toBe(true);
    expect("-2.5".isNumeric()).toBe(true);
  });
  it("keeps loader visible until all callers dismiss", () => {
    Loader.show(); Loader.show("Still working");
    expect(Loader.counter).toBe(2);
    Loader.dismiss(); expect(Loader.counter).toBe(1);
    Loader.dismiss(); expect(Loader.counter).toBe(0);
  });
  it.skipIf(typeof document === "undefined")("manages field errors and clears them on edit", () => {
    document.body.innerHTML = '<input id="email">';
    const field=document.querySelector("#email");
    expect(FieldError.show(field,"Invalid email")).toBe(true);
    expect(field.getAttribute("aria-invalid")).toBe("true");
    FieldError.clear(field);
    expect(field.getAttribute("aria-invalid")).toBe(null);
  });
  it.skipIf(typeof document === "undefined")("creates a page with form helper support and cleans listeners", () => {
    document.body.innerHTML='<form id="form"><input name="email" value="person@example.com"><button type="submit">Save</button></form>';
    const page=new BasePage({root:document});
    page.attachFormHelpers(document.querySelector("form"));
    expect(page.getFieldValue("email")).toBe("person@example.com");
    expect(page.getFormValues().email).toBe("person@example.com");
    expect(page.setFormLoading(true)).toBe(true);
    page.destroy();
  });
  it("normalizes location errors", () => {
    const manager=LocationManager.getInstance();
    expect(manager.normalizeError({code:1}).code).toBe("permission_denied");
    manager.clear();
  });
});
