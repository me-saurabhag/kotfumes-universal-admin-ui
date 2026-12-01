/** Optional string validation helpers. Call Validation.init() once to install legacy methods. */
const patterns = {
  isValidMobile: /^[6-9]\d{9}$/,
  isNumber: /^\d+$/,
  isValidEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  isValidPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
  isValidPinCode: /^\d{6}$/,
  isValidAadhaar: /^[2-9][0-9]{11}$/,
  isUuid4: /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
};
export default class Validation {
  static init() {
    for (const [name, regex] of Object.entries(patterns)) {
      if (!Object.prototype.hasOwnProperty.call(String.prototype, name)) {
        Object.defineProperty(String.prototype, name, { configurable: true, writable: true, value() { return regex.test(String(this)); } });
      }
    }
    const methods = {
      isBlank() { return String(this).trim() === ""; },
      isNumeric() { const s=String(this).trim(); return s !== "" && /^-?\d+(\.\d+)?$/.test(s); },
      isInteger() { const s=String(this).trim(); return s !== "" && /^-?\d+$/.test(s); },
      isPositiveNumber() { return this.isNumeric() && Number(this) > 0; },
      isPositiveInteger() { return this.isInteger() && Number(this) > 0; },
      isNonNegativeNumber() { return this.isNumeric() && Number(this) >= 0; },
    };
    for (const [name, method] of Object.entries(methods)) if (!Object.prototype.hasOwnProperty.call(String.prototype,name)) Object.defineProperty(String.prototype,name,{configurable:true,writable:true,value:method});
    return this;
  }
  static test(value, rule) {
    if (patterns[rule]) return patterns[rule].test(String(value ?? ""));
    if (rule === "isBlank") return String(value ?? "").trim() === "";
    if (rule === "isNumeric") return /^-?\d+(\.\d+)?$/.test(String(value ?? "").trim());
    if (rule === "isInteger") return /^-?\d+$/.test(String(value ?? "").trim());
    return false;
  }
}
