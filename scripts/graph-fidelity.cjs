"use strict";

const CHECKS = Object.freeze(["geometry", "labels", "arrows", "shading", "light1440", "light390", "dark1440", "dark390"]);
function reviewTemplate() {
  return { version: 1, specSha256: null, manifestSha256: null,
    sourceInventory: { axes: { x: "", y: "" }, plotAspectRatio: null, curves: [], visibleMarkers: null, arrows: [], regions: [], guideLabels: [] },
    checks: Object.fromEntries(CHECKS.map(key => [key, { passed: false, notes: "" }])) };
}

// This compares recorded observations to geometry, not pixels or economic truth.
function auditReview(spec, evidence, hashes) {
  const kind = spec.kind || "chart";
  const errors = [];
  const fail = message => errors.push(message);
  const review = evidence?.fidelityReview;
  if (!review || review.version !== 1) return { valid: false, errors: ["New submissions require fidelityReview version 1; inspect the source inventory and all four previews"], notice: "Recorded claims are not independent vision or teacher approval." };
  if (review.specSha256 !== hashes.specSha256) fail("Fidelity review specSha256 is stale");
  if (review.manifestSha256 !== hashes.manifestSha256) fail("Fidelity review manifestSha256 is stale");
  const inventory = review.sourceInventory;
  const normalized = value => typeof value === "string" ? value.replace(/\s+/g, " ").trim() : null;
  if (kind === "chart") {
  if (!inventory || typeof inventory !== "object") fail("Missing sourceInventory");
  else {
    for (const axis of ["x", "y"]) if (normalized(inventory.axes?.[axis]) !== normalized(spec.axes[axis].label)) fail(`Source ${axis} axis label differs from draft`);
    if (typeof inventory.plotAspectRatio !== "number" || inventory.plotAspectRatio !== spec.axes.aspectRatio) fail("Explicit plot aspect ratio must match the recorded source layout choice");
    if (!Array.isArray(inventory.curves) || inventory.curves.length !== spec.curves.length) fail("Source curve inventory count differs from draft");
    else for (const curve of spec.curves) {
      const observed = inventory.curves.filter(c => c?.id === curve.id);
      if (observed.length !== 1 || observed[0].label !== curve.label || !["linear", "piecewise"].includes(observed[0].shape) || observed[0].shape !== curve.shape) fail(`Source curve ${curve.id} label/shape differs; declare source-supported shape explicitly`);
    }
    if (spec.points.some(p => typeof p.marker !== "boolean")) fail("Every point needs explicit marker:true/false; empty labels do not hide dots");
    if (!Number.isInteger(inventory.visibleMarkers) || inventory.visibleMarkers !== spec.points.filter(p => p.marker !== false).length) fail("Visible marker count differs from source inventory");
    if (!Array.isArray(inventory.arrows) || inventory.arrows.length !== spec.arrows.length) fail("Arrow count differs from source inventory; never invent or omit arrows to fit a template");
    else inventory.arrows.forEach((arrow, i) => {
      if (!["movement", "shift", "axis-indicator", "callout"].includes(arrow?.kind) || typeof arrow.description !== "string" || arrow.description.trim().length < 12 || arrow.description.length > 500) fail(`Arrow ${i} needs a source-specific kind and direction/placement description`);
      if (["axis-indicator", "callout"].includes(arrow?.kind) && !spec.arrows[i].start) fail(`Arrow ${i} is detached in the source; do not substitute an on-curve movement`);
    });
    if (!Array.isArray(inventory.regions) || inventory.regions.length !== spec.areas.length) fail("Shaded region count differs from source inventory");
    else for (const area of spec.areas) {
      const regions = inventory.regions.filter(r => r?.id === area.id);
      if (regions.length !== 1 || regions[0].role !== area.role) fail(`Shaded region ${area.id} role differs from source inventory`);
    }
    const labels = [...new Set(spec.guides.flatMap(g => g.axes.map(axis => spec.points.find(p => p.id === g.point)?.[axis === "x" ? "xLabel" : "yLabel"]).filter(Boolean)))].sort();
    if (!Array.isArray(inventory.guideLabels) || inventory.guideLabels.some(x => typeof x !== "string") || JSON.stringify([...inventory.guideLabels].sort()) !== JSON.stringify(labels)) fail("Symbolic/numeric guide labels differ from source inventory");
  }
  } else if (kind === "schematic") {
    if (!inventory || typeof inventory !== "object" || inventory.kind !== "schematic") fail("Schematic sourceInventory must declare kind:schematic");
    else {
      const count = (value, label, expected) => { if (!Number.isInteger(value) || value !== expected) fail(`Source inventory ${label} count differs from draft`); };
      count(inventory.nodeCount, "node", spec.nodes.length);
      count(inventory.connectorCount, "connector", (spec.connectors || []).length);
      count(inventory.bandCount, "band", (spec.bands || []).length);
      count(inventory.arcCount, "arc", (spec.arcs || []).length);
      count(inventory.labelCount, "label", (spec.labels || []).length);
      if (typeof inventory.layout !== "string" || inventory.layout.trim().length < 12 || inventory.layout.length > 1000) fail("Schematic sourceInventory.layout must describe the source arrangement in at least 12 characters");
    }
  } else if (kind === "table") {
    if (!inventory || typeof inventory !== "object" || inventory.kind !== "table") fail("Table sourceInventory must declare kind:table");
    else {
      if (!Array.isArray(inventory.columns) || JSON.stringify(inventory.columns) !== JSON.stringify(spec.columns)) fail("Source table columns differ from draft");
      if (!Array.isArray(inventory.rows) || inventory.rows.length !== spec.rows.length) fail("Source table row count differs from draft");
      else inventory.rows.forEach((row, i) => {
        if (typeof row?.label !== "string" || row.label !== spec.rows[i].label || !Array.isArray(row.cells) || JSON.stringify(row.cells) !== JSON.stringify(spec.rows[i].cells)) fail(`Source table row ${i} differs from draft`);
      });
    }
  } else if (kind === "data") {
    if (!inventory || typeof inventory !== "object" || inventory.kind !== "data") fail("Data sourceInventory must declare kind:data");
    else {
      if (!["line", "area", "column"].includes(inventory.chartType)) fail("Data sourceInventory.chartType must be line, area or column");
      for (const axis of ["x", "y"]) if (normalized(inventory.axes?.[axis]) !== normalized(spec.axes[axis].label)) fail(`Source data ${axis} axis label differs from draft`);
      if (!Number.isInteger(inventory.seriesCount) || inventory.seriesCount !== spec.series.length) fail("Source data series count differs from draft");
      if (!Number.isInteger(inventory.barCount) || inventory.barCount !== spec.bars.length) fail("Source data bar count differs from draft");
      if (!Number.isInteger(inventory.labelCount) || inventory.labelCount !== spec.labels.length) fail("Source data label count differs from draft");
    }
  } else if (kind === "multipanel") {
    if (!inventory || typeof inventory !== "object" || inventory.kind !== "multipanel") fail("Multipanel sourceInventory must declare kind:multipanel");
    else {
      if (inventory.panelCount !== spec.panels.length) fail("Source panel count differs from draft");
      if (!Array.isArray(inventory.panels) || inventory.panels.length !== spec.panels.length) fail("Source panel inventories are missing");
      else spec.panels.forEach((panel, i) => {
        const observed = inventory.panels[i];
        if (!observed || typeof observed !== "object") { fail(`Source panel ${i} inventory missing`); return; }
        for (const axis of ["x", "y"]) if (normalized(observed.axes?.[axis]) !== normalized(panel.axes[axis].label)) fail(`Source panel ${i} ${axis} axis label differs from draft`);
        if (!Array.isArray(observed.curves) || observed.curves.length !== panel.curves.length) fail(`Source panel ${i} curve count differs from draft`);
      });
    }
  }
  for (const key of CHECKS) {
    const check = review.checks?.[key];
    if (check?.passed !== true || typeof check.notes !== "string" || check.notes.trim().length < 12 || check.notes.length > 1000) fail(`Fidelity check ${key} needs passed:true and specific inspection notes; failed checks must remain pending`);
  }
  return { valid: !errors.length, errors, notice: "Checks compare recorded source observations and artifacts; a model can still misread an image. Human review remains required." };
}
module.exports = { CHECKS, reviewTemplate, auditReview };
