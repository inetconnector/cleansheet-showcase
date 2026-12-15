import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

export class CleanSheetWasmWorkbook {
  constructor(ex) {
    this._ex = ex;
    this._listeners = new Map();
    this._props = { title: "", author: "", company: "" };
  }

  static async load(wasmPath) {
    const wasmBytes = fs.readFileSync(wasmPath);
    const { instance } = await WebAssembly.instantiate(wasmBytes, {});
    return new CleanSheetWasmWorkbook(instance.exports);
  }

  _readOut(len) {
    return Buffer.from(this._ex.memory.buffer, this._ex.out_ptr(), len);
  }

  _writeStr(s) {
    const b = Buffer.from(String(s), "utf8");
    const p = this._ex.alloc(b.length);
    Buffer.from(this._ex.memory.buffer, p, b.length).set(b);
    return [p, b.length];
  }

  on(eventName, fn) {
    if (!this._listeners.has(eventName)) this._listeners.set(eventName, []);
    this._listeners.get(eventName).push(fn);
    return this;
  }

  _emit(eventName, payload) {
    const list = this._listeners.get(eventName) || [];
    for (const fn of list) {
      if (fn(payload) === false) return false;
    }
    return true;
  }

  get version() {
    return this._readOut(this._ex.wasm_version()).toString("utf8");
  }

  get title() { return this._props.title; }
  set title(v) {
    const old = this._props.title;
    this._props.title = String(v);
    this._emit("propertyChanged", { key: "title", oldValue: old, newValue: this._props.title });
  }

  setCell(a1, value) {
    if (!this._emit("cellChanging", { a1, newValue: String(value) })) return null;
    const [a1p, a1l] = this._writeStr(a1);
    const [vp, vl] = this._writeStr(value);
    const jLen = this._ex.wasm_set_cell(a1p, a1l, vp, vl);
    this._ex.dealloc(a1p, a1l);
    this._ex.dealloc(vp, vl);
    const sheetJson = JSON.parse(this._readOut(jLen).toString("utf8"));
    this._emit("cellChanged", { a1, newValue: String(value), sheets: sheetJson.sheets.length });
    return sheetJson;
  }

  exportBytes(format = "xlsx") {
    const [fp, fl] = this._writeStr(format);
    const xLen = this._ex.wasm_export(fp, fl);
    this._ex.dealloc(fp, fl);
    const bytes = Buffer.from(this._readOut(xLen));
    this._emit("afterSave", { format, byteCount: bytes.length });
    return bytes;
  }

  inspectAndValidate(bytes) {
    const xp = this._ex.alloc(bytes.length);
    Buffer.from(this._ex.memory.buffer, xp, bytes.length).set(bytes);
    const valLen = this._ex.wasm_inspect_and_validate(xp, bytes.length);
    this._ex.dealloc(xp, bytes.length);
    return JSON.parse(this._readOut(valLen).toString("utf8"));
  }
}

const wasmPath = process.argv[2] || path.resolve(import.meta.dirname, "../../target/wasm32-unknown-unknown/release/cleansheet_wasm.wasm");
const wb = await CleanSheetWasmWorkbook.load(wasmPath);
assert.equal(wb.version, "1.0.0");

const seen = [];
wb.on("propertyChanged", (e) => seen.push(`prop:${e.key}=${e.newValue}`));
wb.on("cellChanging", (e) => (e.a1 === "Z99" ? false : true));
wb.on("cellChanged", (e) => seen.push(`cell:${e.a1}`));
wb.on("afterSave", (e) => seen.push(`save:${e.format}:${e.byteCount}`));

wb.title = "Node WASM Report";
assert.equal(wb.setCell("Z99", "BLOCKED"), null);
const sheetJson = wb.setCell("D4", "=SUM(D2:D3)+5");
assert.ok(Array.isArray(sheetJson.sheets));

const xlsx = wb.exportBytes("xlsx");
assert.equal(xlsx[0], 0x50);
assert.equal(xlsx[1], 0x4b);

const report = wb.inspectAndValidate(xlsx);
assert.equal(report.validation.valid, true);
assert.ok(seen.length >= 3);

console.log(`Node WASM OO PASS (version=${wb.version}, events=${seen.length}, xlsx=${xlsx.length}B, valid=${report.validation.valid})`);
