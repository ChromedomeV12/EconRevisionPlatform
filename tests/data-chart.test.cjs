const test = require("node:test");
const assert = require("node:assert/strict");
const { validate, render } = require("../data-chart.js");

function fakeDocument() {
  return {
    getElementById() { return null; },
    createElementNS(namespace, tag) {
      return { namespace, tag, attributes: {}, children: [], textContent: "",
        setAttribute(key, value) { this.attributes[key] = value; },
        appendChild(child) { this.children.push(child); return child; }
      };
    }
  };
}
const flatten = node => [node, ...node.children.flatMap(flatten)];
const spec = () => ({
  version: 1, kind: "data", id: "synthetic-data", title: "Synthetic data chart",
  description: "Synthetic line and column data.", coordinateMode: "quantitative",
  axes: { x: { label: "", min: 2016, max: 2021 }, y: { label: "", min: 0, max: 60 }, aspectRatio: 1.5 },
  ticks: { x: [2017, 2018, 2019, 2020, 2021], y: [0, 20, 40, 60] },
  series: [{ id: "rate", label: "Rate", style: "line", tone: "accent", points: [[2016, 21], [2017, 22], [2018, 21], [2019, 32], [2020, 40], [2021, 59]] }],
  bars: [], labels: [{ text: "Source: synthetic", x: 2019, y: 5 }],
  review: { status: "draft", reviewer: null }
});

test("valid data chart validates and renders its line, ticks and labels", () => {
  const value = spec();
  assert.equal(validate(value).valid, true);
  const nodes = flatten(render(value, fakeDocument()));
  assert.ok(nodes.some(node => node.attributes.class === "data-chart-line data-chart-tone-accent"));
  assert.ok(nodes.some(node => node.attributes.class === "data-chart-tick"));
  assert.ok(nodes.some(node => node.attributes.class === "data-chart-annotation"));
});

test("area and column modes are bounded and explicit", () => {
  const area = spec();
  area.series[0].style = "area";
  assert.equal(validate(area).valid, true);
  const nodes = flatten(render(area, fakeDocument()));
  assert.ok(nodes.some(node => node.attributes.class === "data-chart-area data-chart-tone-accent"));

  const bars = spec();
  bars.series = [];
  bars.bars = [{ x: 2017, y0: 0, y1: -2500, width: 0.05 }, { x: 2018, y0: 0, y1: -6000, width: 0.05 }];
  bars.axes.y = { label: "", min: -8000, max: 0 };
  bars.ticks.y = [-8000, -6000, -4000, -2000, 0];
  bars.labels = [{ text: "Source: synthetic", x: 2019, y: -1000 }];
  assert.equal(validate(bars).valid, true);
  assert.ok(flatten(render(bars, fakeDocument())).some(node => node.attributes.class === "data-chart-bar data-chart-tone-accent"));
});

test("data chart rejects non-increasing x, out-of-range values and missing review", () => {
  const bad = spec(); bad.series[0].points[1][0] = 2016; assert.equal(validate(bad).valid, false);
  const range = spec(); range.series[0].points[0][1] = 100; assert.equal(validate(range).valid, false);
  const review = spec(); delete review.review; assert.equal(validate(review).valid, false);
  const bar = spec(); bar.series = []; bar.bars = [{ x: 2017, y0: 0, y1: 0 }]; assert.equal(validate(bar).valid, false);
});
