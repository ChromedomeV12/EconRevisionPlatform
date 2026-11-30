(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.EconDataCharts = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const documents = new WeakMap();
  const ID = /^[A-Za-z][A-Za-z0-9_-]{0,47}$/;
  const TOP = ["version", "kind", "id", "title", "description", "coordinateMode", "axes", "ticks", "series", "bars", "labels", "review"];

  function jsonTree(value, seen = new Set(), depth = 0, budget = { left: 12000 }) {
    if (--budget.left < 0 || depth > 8) return false;
    if (value === null || typeof value === "string" || typeof value === "boolean") return true;
    if (typeof value === "number") return Number.isFinite(value);
    if (typeof value !== "object" || seen.has(value)) return false;
    const array = Array.isArray(value);
    if (array ? value.length > 128 : ![Object.prototype, null].includes(Object.getPrototypeOf(value))) return false;
    seen.add(value);
    const keys = Reflect.ownKeys(value);
    if (keys.length > 129) return false;
    for (const key of keys) {
      if (array && key === "length") continue;
      const property = Object.getOwnPropertyDescriptor(value, key);
      if (typeof key !== "string" || !property.enumerable || !("value" in property)) return false;
      if (array && !/^(0|[1-9]\d*)$/.test(key)) return false;
      if (!jsonTree(property.value, seen, depth + 1, budget)) return false;
    }
    if (array && keys.length !== value.length + 1) return false;
    seen.delete(value);
    return true;
  }

  function validate(spec) {
    const errors = [];
    const fail = (path, message) => { if (errors.length < 100) errors.push(`${path}: ${message}`); };
    const object = (value, fields, optional, path) => {
      if (!value || typeof value !== "object" || Array.isArray(value)) { fail(path, "expected object"); return false; }
      for (const key of Object.keys(value)) if (!fields.includes(key)) fail(`${path}.${key}`, "unknown field");
      for (const key of fields) if (!optional.includes(key) && !Object.hasOwn(value, key)) fail(`${path}.${key}`, "required field");
      return true;
    };
    const text = (value, max, path, allowEmpty = false) => {
      if (allowEmpty && value === "") return;
      if (typeof value !== "string" || !value.trim() || value.length > max || /[\x00-\x1f\x7f]/.test(value)) fail(path, `expected nonempty text, maximum ${max} characters, no control characters`);
    };
    const choice = (value, choices, path) => { if (!choices.includes(value)) fail(path, `expected ${choices.join(" or ")}`); };
    const array = (value, max, path, visit, min = 0) => {
      if (!Array.isArray(value) || value.length < min || value.length > max) { fail(path, `expected ${min}..${max} entries`); return false; }
      value.forEach((item, index) => visit(item, `${path}[${index}]`));
      return true;
    };
    const ids = new Set();
    const id = (value, path) => {
      if (typeof value !== "string" || !ID.test(value) || ["__proto__", "constructor", "prototype"].includes(value)) fail(path, "expected safe identifier, maximum 48 characters");
      else if (ids.has(value)) fail(path, "duplicate identifier");
      else ids.add(value);
    };
    const coordinate = (value, axis, path) => {
      if (typeof value !== "number" || !Number.isFinite(value) || value < axis.min || value > axis.max) fail(path, "coordinate outside axis bounds");
    };
    try {
      if (!jsonTree(spec)) return { valid: false, errors: ["spec: expected bounded plain JSON without accessors or cycles"] };
      if (!object(spec, TOP, [], "spec")) return { valid: false, errors };
      if (spec.version !== 1) fail("version", "expected 1");
      if (spec.kind !== "data") fail("kind", "expected data");
      id(spec.id, "id"); text(spec.title, 120, "title"); text(spec.description, 1000, "description");
      choice(spec.coordinateMode, ["quantitative", "schematic"], "coordinateMode");
      if (object(spec.axes, ["x", "y", "aspectRatio"], ["aspectRatio"], "axes")) for (const key of ["x", "y"]) {
        const axis = spec.axes[key];
        if (object(axis, ["label", "min", "max"], [], `axes.${key}`)) {
          text(axis.label, 48, `axes.${key}.label`, true);
          if (![axis.min, axis.max].every(n => typeof n === "number" && Number.isFinite(n) && Math.abs(n) <= 1e6) || axis.max - axis.min < 1e-6) fail(`axes.${key}`, "expected finite bounds within +/-1000000 and span >= 0.000001");
        }
      }
      if (Object.hasOwn(spec.axes, "aspectRatio") && (typeof spec.axes.aspectRatio !== "number" || !Number.isFinite(spec.axes.aspectRatio) || spec.axes.aspectRatio < 0.8 || spec.axes.aspectRatio > 2.4)) fail("axes.aspectRatio", "expected plot width/height ratio from 0.8 to 2.4");
      if (errors.length) return { valid: false, errors };
      if (spec.ticks !== undefined) {
        if (object(spec.ticks, ["x", "y"], ["x", "y"], "ticks")) for (const key of ["x", "y"]) {
          if (Object.hasOwn(spec.ticks, key)) {
            array(spec.ticks[key], 32, `ticks.${key}`, (value, path) => coordinate(value, spec.axes[key], path), 1);
            if (Array.isArray(spec.ticks[key]) && new Set(spec.ticks[key]).size !== spec.ticks[key].length) fail(`ticks.${key}`, "duplicate tick");
          }
        }
      }
      array(spec.series, 16, "series", (series, path) => {
        if (!object(series, ["id", "label", "style", "tone", "points"], ["style", "tone"], path)) return;
        id(series.id, `${path}.id`); text(series.label, 40, `${path}.label`, true);
        if (Object.hasOwn(series, "style")) choice(series.style, ["line", "area"], `${path}.style`);
        if (Object.hasOwn(series, "tone")) choice(series.tone, ["neutral", "muted", "accent", "magenta", "cyan", "warning"], `${path}.tone`);
        array(series.points, 64, `${path}.points`, (point, pointPath) => {
          if (!Array.isArray(point) || point.length !== 2) { fail(pointPath, "expected [x,y]"); return; }
          coordinate(point[0], spec.axes.x, `${pointPath}.x`);
          coordinate(point[1], spec.axes.y, `${pointPath}.y`);
        }, 2);
        if (Array.isArray(series.points)) series.points.slice(1).forEach((point, i) => {
          if (point[0] <= series.points[i][0]) fail(path, "series x values must be strictly increasing");
        });
      });
      array(spec.bars, 128, "bars", (bar, path) => {
        if (!object(bar, ["x", "y0", "y1", "width", "tone"], ["width", "tone"], path)) return;
        coordinate(bar.x, spec.axes.x, `${path}.x`); coordinate(bar.y0, spec.axes.y, `${path}.y0`); coordinate(bar.y1, spec.axes.y, `${path}.y1`);
        if (Object.hasOwn(bar, "width") && (typeof bar.width !== "number" || !Number.isFinite(bar.width) || bar.width <= 0 || bar.width > 1)) fail(`${path}.width`, "expected 0..1");
        if (Object.hasOwn(bar, "tone")) choice(bar.tone, ["neutral", "muted", "accent", "magenta", "cyan", "warning"], `${path}.tone`);
        if (bar.y0 === bar.y1) fail(path, "zero-height bar");
      });
      array(spec.labels, 32, "labels", (label, path) => {
        if (!object(label, ["text", "x", "y"], [], path)) return;
        text(label.text, 80, `${path}.text`); coordinate(label.x, spec.axes.x, `${path}.x`); coordinate(label.y, spec.axes.y, `${path}.y`);
      });
      if (object(spec.review, ["status", "reviewer"], [], "review")) {
        choice(spec.review.status, ["draft", "reviewed"], "review.status");
        if (spec.review.reviewer !== null) text(spec.review.reviewer, 120, "review.reviewer");
        if (spec.review.status === "reviewed" && spec.review.reviewer === null) fail("review.reviewer", "reviewed charts require a reviewer");
      }
      return { valid: !errors.length, errors };
    } catch (_) {
      return { valid: false, errors: ["spec: unreadable JSON input"] };
    }
  }

  function render(spec, document) {
    const result = validate(spec);
    if (!result.valid) throw new TypeError(`Invalid data chart: ${result.errors.join("; ")}`);
    if (!document || typeof document.createElementNS !== "function") throw new TypeError("render requires a DOM document");
    let serial = (documents.get(document) || 0) + 1;
    while (document.getElementById(`econ-data-chart-${serial}-title`)) serial++;
    documents.set(document, serial);
    const prefix = `econ-data-chart-${serial}`;
    const make = (name, attributes = {}, parent) => {
      const node = document.createElementNS(NS, name);
      for (const [key, value] of Object.entries(attributes)) if (value !== undefined) node.setAttribute(key, String(value));
      if (parent) parent.appendChild(node);
      return node;
    };
    const plotHeight = spec.axes.aspectRatio ? 416 / spec.axes.aspectRatio : 212;
    const bottom = 54 + plotHeight;
    const height = bottom + 94;
    const svg = make("svg", { class: "econ-data-chart", viewBox: `0 0 640 ${height}`, preserveAspectRatio: "xMidYMid meet", width: 640, height, role: "img", "aria-labelledby": `${prefix}-title ${prefix}-desc`, "data-kind": "data" });
    make("title", { id: `${prefix}-title` }, svg).textContent = spec.title;
    make("desc", { id: `${prefix}-desc` }, svg).textContent = `${spec.description} Data visualization; values are transcribed from the printed source and remain illustrative unless separately verified.${spec.review.status === "draft" ? " Draft; not teacher reviewed." : ` Reviewed by ${spec.review.reviewer}.`}`;
    make("rect", { class: "data-chart-paper", width: 640, height }, svg);
    const x = value => 112 + (value - spec.axes.x.min) / (spec.axes.x.max - spec.axes.x.min) * 416;
    const y = value => bottom - (value - spec.axes.y.min) / (spec.axes.y.max - spec.axes.y.min) * plotHeight;
    const line = (a, b, cls, extra = {}) => make("line", { class: cls, x1: a[0], y1: a[1], x2: b[0], y2: b[1], ...extra }, svg);
    const text = (value, px, py, cls, maxWidth = 180, attributes = {}) => {
      if (!value) return;
      const node = make("text", { class: cls, x: px, y: py, "text-anchor": "middle", ...attributes }, svg);
      const chunks = [];
      let rest = value;
      while (rest.length > 22 && chunks.length < 1) {
        let split = rest.lastIndexOf(" ", 22); if (split < 11) split = 22;
        chunks.push(rest.slice(0, split)); rest = rest.slice(split).trimStart();
      }
      chunks.push(rest);
      chunks.forEach((chunk, index) => {
        const estimated = Array.from(chunk).reduce((sum, char) => sum + (/[WM@%\u0080-\uffff]/.test(char) ? 20 : /[ilI.,' ]/.test(char) ? 6 : /[A-Z]/.test(char) ? 13 : 10), 0);
        make("tspan", { x: px, dy: index ? 19 : 0, ...(estimated > maxWidth ? { textLength: maxWidth, lengthAdjust: "spacingAndGlyphs" } : {}) }, node).textContent = chunk;
      });
    };
    const ticks = spec.ticks || {};
    for (const value of ticks.x || []) {
      const px = x(value);
      line([px, 30], [px, bottom], "data-chart-grid");
      text(String(value), px, bottom + 24, "data-chart-tick", 90);
    }
    for (const value of ticks.y || []) {
      const py = y(value);
      line([112, py], [556, py], "data-chart-grid");
      text(String(value), 102, py + 5, "data-chart-tick", 90, { "text-anchor": "end" });
    }
    line([112, bottom], [556, bottom], "data-chart-axis");
    line([112, bottom], [112, 30], "data-chart-axis");
    if (spec.axes.x.label) text(spec.axes.x.label, 332, bottom + 63, "data-chart-axis-label", 400);
    if (spec.axes.y.label) {
      const middle = 46 + plotHeight / 2;
      text(spec.axes.y.label, 25, middle, "data-chart-axis-label", 250, { transform: `rotate(-90 25 ${middle})` });
    }
    for (const bar of spec.bars) {
      const width = (bar.width || 0.7) / (spec.axes.x.max - spec.axes.x.min) * 416;
      const top = Math.min(y(bar.y0), y(bar.y1));
      make("rect", { class: `data-chart-bar data-chart-tone-${bar.tone || "accent"}`, x: x(bar.x) - width / 2, y: top, width, height: Math.abs(y(bar.y0) - y(bar.y1)) }, svg);
    }
    for (const series of spec.series) {
      const points = series.points.map(point => `${x(point[0])},${y(point[1])}`).join(" ");
      if (series.style === "area") {
        const baseline = y(Math.max(spec.axes.y.min, Math.min(spec.axes.y.max, 0)));
        make("polygon", { class: `data-chart-area data-chart-tone-${series.tone || "accent"}`, points: `${x(series.points[0][0])},${baseline} ${points} ${x(series.points[series.points.length - 1][0])},${baseline}` }, svg);
      }
      make("polyline", { class: `data-chart-line data-chart-tone-${series.tone || "accent"}`, points }, svg);
      if (series.label) {
        const end = series.points[series.points.length - 1];
        text(series.label, Math.min(556, x(end[0]) + 34), Math.max(40, y(end[1]) - 12), "data-chart-series-label", 120);
      }
    }
    for (const label of spec.labels) text(label.text, x(label.x), y(label.y), "data-chart-annotation", 180);
    return svg;
  }

  return Object.freeze({ validate, render });
});
