"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");
const { createWorkflow, TASKS, MAX_JSON_BYTES } = require("../scripts/graph-work.cjs");
const { CHECKS, auditReview } = require("../scripts/graph-fidelity.cjs");
const { fixture: graphFixture } = require("./graphs.cjs");
const hash = bytes => crypto.createHash("sha256").update(bytes).digest("hex");

// Synthetic fixtures test bookkeeping, not fidelity to a textbook image.
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "econ-graph-work-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.mkdirSync(path.join(root, "assets/diagrams"), { recursive: true });
  for (const name of ["graph.js", "graph.css"]) fs.copyFileSync(path.join(__dirname, "..", name), path.join(root, name));
  for (const task of TASKS) fs.writeFileSync(path.join(root, task.source), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 1]));
  const workflow = createWorkflow({ root });
  return { root, workflow, absolute: relative => path.join(root, relative) };
}

function writeJson(file, value) { fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`); }

function reviewedArtifacts(f, id, spec, evidence) {
  const paths = f.workflow.paths(id), directory = path.dirname(paths.draft).split(path.sep).join("/");
  const screenshots = ["light", "dark"].flatMap(theme => [390, 1440].map(width => {
    const relative = `${directory}/review-${theme}-${width}.png`;
    fs.copyFileSync(f.absolute(TASKS[0].source), f.absolute(relative));
    return { path: relative, sha256: hash(fs.readFileSync(f.absolute(relative))) };
  }));
  const specSha256 = hash(fs.readFileSync(f.absolute(paths.draft)));
  const manifestPath = f.absolute(`${directory}/render-manifest.json`);
  writeJson(manifestPath, { sourceSha256: evidence.sourceSha256, specSha256,
    rendererSha256: hash(fs.readFileSync(f.absolute("graph.js"))), stylesheetSha256: hash(fs.readFileSync(f.absolute("graph.css"))), screenshots });
  evidence.fidelityReview = { version: 1, specSha256, manifestSha256: hash(fs.readFileSync(manifestPath)),
    sourceInventory: { axes: { x: spec.axes.x.label, y: spec.axes.y.label }, plotAspectRatio: spec.axes.aspectRatio,
      curves: spec.curves.map(c => ({ id: c.id, label: c.label, shape: c.shape })), visibleMarkers: spec.points.filter(p => p.marker !== false).length,
      arrows: spec.arrows.map(() => ({ kind: "shift", description: "Synthetic source-supported direction and position." })),
      regions: spec.areas.map(a => ({ id: a.id, role: a.role })), guideLabels: [] },
    checks: Object.fromEntries(CHECKS.map(k => [k, { passed: true, notes: `Synthetic ${k} inspection claim; not actual visual evidence.` }])) };
}

function ready(f, id = "demand") {
  f.workflow.init();
  const paths = f.workflow.paths(id);
  const spec = JSON.parse(fs.readFileSync(f.absolute(paths.draft), "utf8"));
  spec.description = "Synthetic schematic fixture, not source reconstruction.";
  spec.axes.aspectRatio = 1.5;
  spec.curves = [{ id: "D", label: "D", role: "demand", shape: "linear", points: [[10, 90], [90, 10]] }];
  writeJson(f.absolute(paths.draft), spec);
  const result = f.workflow.validate(id);
  assert.equal(result.valid, true, result.errors.join("; "));
  const evidence = { visualInspected: true, sourceSha256: result.sourceSha256, uncertainties: [], fidelityNotes: "Synthetic unit-test inspection claim only; not a real visual review.", renderInspected: true, renderSpecSha256: result.specSha256 };
  reviewedArtifacts(f, id, spec, evidence);
  writeJson(f.absolute(paths.evidence), evidence);
  return { paths, spec, evidence, result };
}

test("init creates missing templates only; next returns bounded exact source packet", t => {
  const f = fixture(t);
  assert.equal(f.workflow.next().id, "demand");
  f.workflow.init();
  const next = f.workflow.next();
  assert.equal(next.paths.draft, "private-sources/graph-work/demand/draft.json");
  assert.equal(next.paths.source, TASKS[0].source);
  assert.equal(next.sourceSha256, hash(fs.readFileSync(f.absolute(next.paths.source))));
  assert.equal(next.template.coordinateMode, "schematic");
  assert.equal(next.provenance.pdfViewerPage, 114);
  const draft = f.absolute(next.paths.draft);
  fs.writeFileSync(draft, "keep existing broken draft");
  f.workflow.init();
  assert.equal(fs.readFileSync(draft, "utf8"), "keep existing broken draft");
  assert.equal(f.workflow.validate("demand").valid, false);
  assert.equal(f.workflow.status().tasks.length, 2);
});

test("packet returns the exact requested task and current status without initializing", t => {
  const f = fixture(t);
  const packet = f.workflow.packet("price-elasticity");
  assert.equal(packet.id, "price-elasticity");
  assert.equal(packet.paths.source, TASKS[1].source);
  assert.equal(packet.sourceSha256, hash(fs.readFileSync(f.absolute(TASKS[1].source))));
  assert.equal(packet.status, "pending");
  assert.ok(Array.isArray(packet.errors));
  assert.match(packet.previewCommand, /price-elasticity/);
  assert.equal(fs.existsSync(f.absolute("private-sources/graph-work")), false);
});

test("scoped status excludes unrelated graph assets before reading their bytes", t => {
  const f = fixture(t), originalOpen = fs.openSync;
  const unrelated = path.resolve(f.absolute(TASKS[1].source));
  fs.openSync = function (file, ...args) {
    if (typeof file === "string" && path.resolve(file) === unrelated) throw new Error("Unrelated image must not be read");
    return originalOpen.call(this, file, ...args);
  };
  try {
    assert.deepEqual(f.workflow.status({ book: "TB-01", start: 114, end: 114 }).tasks.map(task => task.id), ["demand"]);
    assert.deepEqual(f.workflow.status({ book: "TB-02", start: 1, end: 1401 }).tasks, []);
    assert.ok(f.workflow.status().tasks[1].errors.some(error => error.includes("Unrelated image")));
  } finally { fs.openSync = originalOpen; }
  for (const scope of [null, {}, { book: "TB-03", start: 1, end: 2 }, { book: "TB-01", start: 3, end: 2 }, { book: "TB-01", start: 1, end: 2, extra: true }]) assert.throws(() => f.workflow.status(scope), /Invalid graph status scope/);
  assert.equal(fs.existsSync(f.absolute("private-sources/graph-work")), false);
});

test("submit is immutable and idempotent; next advances only matching hashes", t => {
  const f = fixture(t);
  ready(f);
  const submitted = f.workflow.submit("demand");
  const file = f.absolute(submitted.snapshot);
  const bytes = fs.readFileSync(file);
  assert.equal(submitted.reviewStatus, "drafted_needs_review");
  assert.equal(f.workflow.status().tasks[0].status, "submitted");
  assert.equal(f.workflow.next().id, "price-elasticity");
  assert.equal(f.workflow.submit("demand").snapshot, submitted.snapshot);
  assert.deepEqual(fs.readFileSync(file), bytes);
  ready(f, "price-elasticity");
  f.workflow.submit("price-elasticity");
  assert.equal(f.workflow.next().complete, true);
  const saved = JSON.parse(bytes);
  assert.equal(hash(saved.specJson), submitted.specSha256);
  assert.equal(hash(saved.evidenceJson), submitted.evidenceSha256);
  assert.equal(JSON.parse(saved.specJson).review.status, "draft");
});

test("source, draft byte edits, evidence changes and render hash invalidate resume", t => {
  const f = fixture(t);
  const { paths, evidence, spec } = ready(f);
  const first = f.workflow.submit("demand");
  fs.appendFileSync(f.absolute(paths.draft), " ");
  assert.equal(f.workflow.status().tasks[0].status, "stale");
  assert.equal(f.workflow.next().id, "demand");
  assert.throws(() => f.workflow.submit("demand"), /renderSpecSha256/);
  evidence.renderSpecSha256 = hash(fs.readFileSync(f.absolute(paths.draft)));
  reviewedArtifacts(f, "demand", spec, evidence);
  writeJson(f.absolute(paths.evidence), evidence);
  const second = f.workflow.submit("demand");
  assert.notEqual(second.snapshot, first.snapshot);
  evidence.uncertainties.push("Changed review evidence");
  writeJson(f.absolute(paths.evidence), evidence);
  assert.equal(f.workflow.status().tasks[0].status, "stale");
  f.workflow.submit("demand");
  fs.appendFileSync(f.absolute(paths.source), Buffer.from([2]));
  assert.equal(f.workflow.status().tasks[0].status, "stale");
  assert.throws(() => f.workflow.submit("demand"), /sourceSha256/);
  assert.ok(fs.existsSync(f.absolute(first.snapshot)));
});

test("submission requires explicit original/render inspection and structured evidence", t => {
  const f = fixture(t);
  const { paths, evidence } = ready(f);
  for (const change of [
    { visualInspected: false }, { sourceSha256: "0".repeat(64) },
    { uncertainties: "none" }, { uncertainties: [42] }, { fidelityNotes: " " },
    { renderInspected: false }, { renderSpecSha256: "0".repeat(64) },
  ]) {
    writeJson(f.absolute(paths.evidence), { ...evidence, ...change });
    assert.throws(() => f.workflow.submit("demand"));
  }
  assert.equal(fs.existsSync(f.absolute("private-sources/graph-work/.writer.lock")), false);
});

test("new submissions require an inventory/checklist; exact legacy snapshots remain readable only", t => {
  const f = fixture(t);
  const { paths, evidence } = ready(f);
  delete evidence.fidelityReview;
  writeJson(f.absolute(paths.evidence), evidence);
  assert.throws(() => f.workflow.submit("demand"), /fidelityReview/);
  const specJson = fs.readFileSync(f.absolute(paths.draft), "utf8"), evidenceJson = fs.readFileSync(f.absolute(paths.evidence), "utf8");
  const sourceSha256 = evidence.sourceSha256, specSha256 = hash(specJson), evidenceSha256 = hash(evidenceJson);
  const key = hash(JSON.stringify([1, sourceSha256, specSha256, evidenceSha256, "drafted_needs_review"]));
  fs.mkdirSync(f.absolute(paths.submissions), { recursive: true });
  writeJson(f.absolute(`${paths.submissions}/${key}.json`), { version: 1, id: "demand", status: "drafted_needs_review", sourceSha256, specSha256, evidenceSha256, specJson, evidenceJson });
  assert.equal(f.workflow.status().tasks[0].status, "submitted");
  assert.equal(f.workflow.status().tasks[0].fidelityProtocol, "legacy-inspection-flags");
  assert.equal(f.workflow.submit("demand").snapshot, `${paths.submissions}/${key}.json`);
  evidence.uncertainties.push("A new revision must use the new gate.");
  writeJson(f.absolute(paths.evidence), evidence);
  assert.throws(() => f.workflow.submit("demand"), /fidelityReview/);
});

test("legacy submitted status warns on capture runtime hash changes without reading screenshot bytes", t => {
  for (const [runtimeFile, component] of [["graph.js", "renderer"], ["graph.css", "stylesheet"]]) {
    const f = fixture(t);
    const { paths, evidence } = ready(f);
    delete evidence.fidelityReview;
    writeJson(f.absolute(paths.evidence), evidence);
    const specJson = fs.readFileSync(f.absolute(paths.draft), "utf8"), evidenceJson = fs.readFileSync(f.absolute(paths.evidence), "utf8");
    const sourceSha256 = evidence.sourceSha256, specSha256 = hash(specJson), evidenceSha256 = hash(evidenceJson);
    const key = hash(JSON.stringify([1, sourceSha256, specSha256, evidenceSha256, "drafted_needs_review"]));
    const snapshotPath = `${paths.submissions}/${key}.json`;
    fs.mkdirSync(f.absolute(paths.submissions), { recursive: true });
    writeJson(f.absolute(snapshotPath), { version: 1, id: "demand", status: "drafted_needs_review", sourceSha256, specSha256, evidenceSha256, specJson, evidenceJson });
    const snapshotBytes = fs.readFileSync(f.absolute(snapshotPath));
    const manifest = JSON.parse(fs.readFileSync(f.absolute("private-sources/graph-work/demand/render-manifest.json"), "utf8"));
    fs.writeFileSync(f.absolute(manifest.screenshots[0].path), "not rehashed by status");

    let status = f.workflow.status().tasks[0];
    assert.equal(status.status, "submitted");
    assert.equal(status.captureWarning, undefined);
    fs.appendFileSync(f.absolute(runtimeFile), "\n/* runtime changed */\n");
    status = f.workflow.status().tasks[0];
    assert.equal(status.status, "submitted");
    assert.equal(status.fidelityProtocol, "legacy-inspection-flags");
    assert.deepEqual(status.captureWarning, {
      code: "runtime_hash_mismatch",
      mismatches: [component],
      message: "Stored capture runtime differs; recapture and inspect before relying on it.",
    });
    assert.deepEqual(fs.readFileSync(f.absolute(snapshotPath)), snapshotBytes);
  }
});

test("source inventory mismatches and failed visual checks block new submissions", t => {
  const f = fixture(t);
  const { paths, evidence } = ready(f);
  for (const mutate of [
    r => { r.sourceInventory.visibleMarkers = 2; },
    r => { r.sourceInventory.arrows = [{ kind: "movement", description: "Unprinted invented movement arrow." }]; },
    r => { r.sourceInventory.curves[0].shape = "piecewise"; },
    r => { r.sourceInventory.axes.x = "Wrong quantity units"; },
    r => { r.sourceInventory.plotAspectRatio = 2; },
    r => { r.sourceInventory.regions = [{ id: "invented", role: "welfare" }]; },
    r => { r.sourceInventory.guideLabels = ["P99"]; },
    r => { r.checks.geometry.passed = false; },
    r => { r.checks.light390.notes = "ok"; },
    r => { r.manifestSha256 = "0".repeat(64); },
  ]) {
    const copy = structuredClone(evidence); mutate(copy.fidelityReview);
    writeJson(f.absolute(paths.evidence), copy);
    assert.equal(f.workflow.audit("demand").valid, false);
    assert.throws(() => f.workflow.submit("demand"));
  }
  writeJson(f.absolute(paths.evidence), evidence);
  assert.equal(f.workflow.audit("demand").valid, true);
});

test("manifest, screenshot bytes and runtime changes invalidate new-protocol review", t => {
  const f = fixture(t);
  ready(f); f.workflow.submit("demand");
  const manifestPath = f.absolute("private-sources/graph-work/demand/render-manifest.json");
  const original = fs.readFileSync(manifestPath), manifest = JSON.parse(original);
  manifest.screenshots[0].path = "../../outside.png";
  writeJson(manifestPath, manifest);
  assert.match(f.workflow.audit("demand").errors.join("; "), /task-local/);
  fs.writeFileSync(manifestPath, original);
  const screenshot = f.absolute(manifest.screenshots[1].path), image = fs.readFileSync(screenshot);
  fs.appendFileSync(screenshot, "changed bytes");
  assert.match(f.workflow.audit("demand").errors.join("; "), /screenshot bytes/);
  assert.equal(f.workflow.status().tasks[0].status, "stale");
  fs.writeFileSync(screenshot, image);
  fs.appendFileSync(f.absolute("graph.css"), "\n/* changed runtime */\n");
  assert.match(f.workflow.audit("demand").errors.join("; "), /Renderer\/stylesheet changed/);
  assert.throws(() => f.workflow.submit("demand"), /Renderer\/stylesheet changed/);
  assert.equal(fs.existsSync(f.absolute("private-sources/graph-work/.writer.lock")), false);
});

test("explicit dot policy and detached source arrow kinds are enforced", t => {
  const f = fixture(t);
  const { paths, spec, evidence } = ready(f);
  spec.points = [{ id: "a", label: "", curve: "D", x: 30, y: 70 }, { id: "b", label: "", curve: "D", x: 70, y: 30, marker: false }];
  spec.arrows = [{ from: "a", to: "b" }];
  writeJson(f.absolute(paths.draft), spec);
  evidence.renderSpecSha256 = hash(fs.readFileSync(f.absolute(paths.draft)));
  reviewedArtifacts(f, "demand", spec, evidence);
  evidence.fidelityReview.sourceInventory.arrows[0].kind = "axis-indicator";
  writeJson(f.absolute(paths.evidence), evidence);
  const errors = f.workflow.audit("demand").errors.join("; ");
  assert.match(errors, /explicit marker/);
  assert.match(errors, /detached in the source/);
  spec.points[0].marker = false;
  spec.arrows = [{ start: [-14, 70], end: [-14, 30] }];
  writeJson(f.absolute(paths.draft), spec);
  evidence.renderSpecSha256 = hash(fs.readFileSync(f.absolute(paths.draft)));
  reviewedArtifacts(f, "demand", spec, evidence);
  evidence.fidelityReview.sourceInventory.arrows[0].kind = "axis-indicator";
  writeJson(f.absolute(paths.evidence), evidence);
  assert.equal(f.workflow.audit("demand").valid, true);
});

test("draft-only task policy rejects reviewed, quantitative, mismatched and empty specs", t => {
  const f = fixture(t);
  const { paths, spec } = ready(f);
  for (const change of [
    { review: { status: "reviewed", reviewer: "Someone" } },
    { review: { status: "draft", reviewer: "Someone" } },
    { coordinateMode: "quantitative" }, { id: "other" }, { curves: [] },
  ]) {
    writeJson(f.absolute(paths.draft), { ...spec, ...change });
    assert.equal(f.workflow.validate("demand").valid, false);
    assert.throws(() => f.workflow.submit("demand"));
  }
});

test("unknown and traversal ids are rejected before path access", t => {
  const f = fixture(t);
  for (const id of ["../demand", "..", "demand/../../x", "DEMAND", "constructor", "supply", "demand\\x"]) {
    for (const method of ["paths", "packet", "validate", "submit"]) assert.throws(() => f.workflow[method](id));
  }
});

test("JSON size, malformed data and snapshot tampering fail closed", t => {
  const f = fixture(t);
  const { paths, evidence } = ready(f);
  const submission = f.workflow.submit("demand");
  const original = fs.readFileSync(f.absolute(paths.draft));
  fs.writeFileSync(f.absolute(paths.draft), Buffer.alloc(MAX_JSON_BYTES + 1, 32));
  assert.match(f.workflow.validate("demand").errors.join(" "), /131072/);
  assert.notEqual(f.workflow.status().tasks[0].status, "submitted");
  fs.writeFileSync(f.absolute(paths.draft), original);
  fs.writeFileSync(f.absolute(paths.evidence), Buffer.alloc(MAX_JSON_BYTES + 1, 32));
  assert.throws(() => f.workflow.submit("demand"), /131072/);
  writeJson(f.absolute(paths.evidence), evidence);
  fs.writeFileSync(f.absolute(submission.snapshot), "{}");
  assert.notEqual(f.workflow.status().tasks[0].status, "submitted");
  assert.throws(() => f.workflow.submit("demand"), /corrupt/);
  assert.equal(fs.readFileSync(f.absolute(submission.snapshot), "utf8"), "{}");
});

test("writer lock blocks init/submit and is never automatically cleared", t => {
  const f = fixture(t);
  ready(f);
  const lock = f.absolute("private-sources/graph-work/.writer.lock");
  fs.writeFileSync(lock, "existing writer on another machine");
  assert.throws(() => f.workflow.init(), /Writer lock/);
  assert.throws(() => f.workflow.submit("demand"), /Writer lock/);
  f.workflow.status();
  assert.equal(fs.readFileSync(lock, "utf8"), "existing writer on another machine");
});

test("source symlink and output directory junction cannot escape workspace", t => {
  const f = fixture(t);
  ready(f);
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "econ-graph-outside-"));
  t.after(() => fs.rmSync(outside, { recursive: true, force: true }));
  const source = f.absolute(TASKS[0].source);
  fs.copyFileSync(source, path.join(outside, "source.png"));
  fs.unlinkSync(source);
  try { fs.symlinkSync(path.join(outside, "source.png"), source); }
  catch (error) {
    if (error.code !== "EPERM") throw error;
    fs.copyFileSync(path.join(outside, "source.png"), source);
    // Windows may deny file symlinks; directory junctions still exercise ancestors.
  }
  if (fs.lstatSync(source).isSymbolicLink()) {
    assert.match(f.workflow.validate("demand").errors.join(" "), /Symlink/);
    assert.throws(() => f.workflow.submit("demand"), /Symlink/);
    fs.unlinkSync(source);
    fs.copyFileSync(path.join(outside, "source.png"), source);
  }
  const g = fixture(t);
  fs.mkdirSync(g.absolute("private-sources"));
  const work = g.absolute("private-sources/graph-work");
  try { fs.symlinkSync(outside, work, process.platform === "win32" ? "junction" : "dir"); }
  catch (error) {
    if (!["EPERM", "EACCES", "ENOTSUP"].includes(error.code)) throw error;
    t.skip("Host sandbox does not permit symlink/junction fixtures");
    return;
  }
  assert.throws(() => g.workflow.init(), /Symlink/);
  assert.throws(() => g.workflow.submit("demand"), /Symlink/);
  assert.equal(fs.readdirSync(outside).includes("demand"), false);
});

test("CLI rejects unsafe environment override and unsupported commands without init", () => {
  const script = path.resolve(__dirname, "../scripts/graph-work.cjs");
  const env = { ...process.env, ECON_GRAPH_WORK_ROOT: os.tmpdir() };
  const result = spawnSync(process.execPath, [script, "init"], { env, encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /isolated fixtures/);
  for (const args of [["publish"], ["next", "demand"], ["submit"], ["packet"], ["packet", "demand", "extra"], ["validate", "demand", "extra"]]) {
    const invalid = spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
    assert.equal(invalid.status, 1);
    assert.match(invalid.stderr, /Usage:/);
  }
  const unsafePacket = spawnSync(process.execPath, [script, "packet", "../demand"], { encoding: "utf8" });
  assert.equal(unsafePacket.status, 1);
  assert.match(unsafePacket.stderr, /Unsafe task id/);
  const knownPacket = spawnSync(process.execPath, [script, "packet", "demand"], { encoding: "utf8" });
  assert.equal(knownPacket.status, 0, knownPacket.stderr);
  const packet = JSON.parse(knownPacket.stdout);
  assert.equal(packet.id, "demand");
  assert.ok(["pending", "stale", "submitted", "deferred"].includes(packet.status));
});

function acceptedPage(f, page = 12, book = "TB-01") {
  const base = `private-sources/ocr-work/${book}/pages/${String(page).padStart(5, "0")}`;
  fs.mkdirSync(f.absolute(`${base}/figures`), { recursive: true });
  const source = `${base}/figures/fig-final.png`;
  fs.copyFileSync(f.absolute(TASKS[0].source), f.absolute(source));
  const metadataPath = `${base}/figures/fig-final.json`;
  const metadata = { book_id: book, pdf_page: page, asset_id: "fig-final", kind: "diagram", image_path: source,
    image_sha256: hash(fs.readFileSync(f.absolute(source))), source_sha256: "a".repeat(64), evidence_sha256: "b".repeat(64), caption: "Figure 1" };
  writeJson(f.absolute(metadataPath), metadata);
  const transcript = { book_id: book, pdf_page: page, status: "transcribed_needs_review",
    source_sha256: metadata.source_sha256, evidence_sha256: metadata.evidence_sha256,
    figures: [{ kind: "diagram", asset_id: "fig-final" }, { kind: "table", asset_id: "fig-table" }, { kind: "image", asset_id: "fig-photo" }],
    figure_assets: [{ ...metadata, metadata_sha256: hash(fs.readFileSync(f.absolute(metadataPath))) }] };
  const transcriptPath = f.absolute(`${base}/transcription.json`);
  writeJson(transcriptPath, transcript);
  return { base, source, metadataPath, metadata, transcript, transcriptPath };
}

test("accepted final diagrams queue idempotently, not replaced crops, tables or photos", t => {
  const f = fixture(t), page = acceptedPage(f);
  fs.copyFileSync(f.absolute(page.source), f.absolute(`${page.base}/figures/fig-old.png`));
  const before = fs.readFileSync(page.transcriptPath);
  const queue = f.workflow.enqueuePage("TB-01", 12);
  assert.equal(queue.queued.length, 1);
  assert.equal(queue.modelCalled, false);
  const id = queue.queued[0], inputs = f.workflow.paths(id);
  assert.equal(inputs.source, page.source);
  fs.writeFileSync(f.absolute(inputs.draft), "keep unfinished work");
  assert.deepEqual(f.workflow.enqueuePage("TB-01", 12), queue);
  assert.equal(fs.readFileSync(f.absolute(inputs.draft), "utf8"), "keep unfinished work");
  assert.deepEqual(fs.readFileSync(page.transcriptPath), before);
  assert.equal(f.workflow.next("TB-01").id, id);
  assert.equal(f.workflow.next("TB-02").complete, true);
  assert.equal(f.workflow.next().id, "demand");
});

test("resume recovers acceptance-to-queue interruptions and reports corrupt pages", t => {
  const f = fixture(t);
  acceptedPage(f, 13);
  const bad = acceptedPage(f, 14);
  writeJson(bad.transcriptPath, { ...bad.transcript, status: "draft" });
  const recovered = f.workflow.syncOcr("TB-01");
  assert.equal(recovered.queued.length, 1);
  assert.equal(recovered.errors.length, 1);
  assert.equal(recovered.errors[0].page, 14);
  assert.deepEqual(f.workflow.syncOcr("TB-01"), recovered);
});

test("OCR graph registration rejects unaccepted, altered or mismatched provenance", t => {
  for (const change of ["status", "metadata", "image", "source", "evidence", "traversal"]) {
    const f = fixture(t), p = acceptedPage(f);
    if (change === "status") p.transcript.status = "draft";
    if (change === "metadata") p.transcript.figure_assets[0].metadata_sha256 = "0".repeat(64);
    if (change === "image") fs.appendFileSync(f.absolute(p.source), "changed");
    if (change === "source") p.transcript.source_sha256 = "0".repeat(64);
    if (change === "evidence") p.transcript.evidence_sha256 = "0".repeat(64);
    if (change === "traversal") p.transcript.figures[0].asset_id = "../../escape";
    writeJson(p.transcriptPath, p.transcript);
    assert.throws(() => f.workflow.enqueuePage("TB-01", 12), undefined, change);
    assert.equal(fs.existsSync(f.absolute("private-sources/graph-work/.writer.lock")), false);
  }
});

test("legacy accepted transcripts skip registration without rewriting history or guessing backfills", t => {
  const f = fixture(t), p = acceptedPage(f);
  delete p.transcript.figure_assets;
  p.transcript.figures = [{ kind: "diagram", caption: "Figure 1" }, { kind: "image", asset_id: null }];
  writeJson(p.transcriptPath, p.transcript);
  const before = fs.readFileSync(p.transcriptPath);
  const result = f.workflow.syncOcr("TB-01");
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.queued, []);
  assert.deepEqual(result.legacySkipped, [{ page: 12, unlinkedDiagrams: 1 }]);
  assert.deepEqual(fs.readFileSync(p.transcriptPath), before);
  assert.equal(fs.existsSync(f.absolute("private-sources/graph-work/tasks")), false);
  assert.deepEqual(f.workflow.syncOcr("TB-01"), result);
});

test("legacy compatibility does not hide missing referenced assets or malformed records", t => {
  for (const change of ["referenced", "null-assets", "object-assets", "bad-status", "bad-figure"]) {
    const f = fixture(t), p = acceptedPage(f);
    delete p.transcript.figure_assets;
    if (change !== "referenced") p.transcript.figures = [];
    if (change === "null-assets") p.transcript.figure_assets = null;
    if (change === "object-assets") p.transcript.figure_assets = {};
    if (change === "bad-status") p.transcript.status = "draft";
    if (change === "bad-figure") p.transcript.figures = [null];
    writeJson(p.transcriptPath, p.transcript);
    const result = f.workflow.syncOcr("TB-01");
    assert.equal(result.errors.length, 1, change);
    assert.deepEqual(result.legacySkipped, [], change);
    assert.deepEqual(result.queued, [], change);
  }
});

test("registered non-demand graphs can be drafted; unsupported diagrams defer without approval", t => {
  const f = fixture(t), p = acceptedPage(f);
  const [id] = f.workflow.enqueuePage("TB-01", 12).queued;
  const inputs = f.workflow.paths(id);
  const spec = JSON.parse(fs.readFileSync(f.absolute(inputs.draft)));
  spec.curves = [{ id: "S", label: "S", role: "supply", points: [[10, 10], [90, 90]] }];
  writeJson(f.absolute(inputs.draft), spec);
  assert.equal(f.workflow.validate(id).valid, true);
  assert.throws(() => f.workflow.defer(id, " "), /reason/);
  for (const reason of ["Turn budget already used", "Context overflow", "Compaction failed", "Browser unavailable", "Playwright missing", "Vision unavailable", "Interrupted run"]) {
    assert.throws(() => f.workflow.defer(id, reason), /remain pending/);
    assert.equal(fs.existsSync(f.absolute(`private-sources/graph-work/${id}/deferred.json`)), false);
  }
  f.workflow.defer(id, "Source includes a flowchart unsupported by the Cartesian schema.");
  assert.equal(f.workflow.status().tasks.find(task => task.id === id).status, "deferred");
  assert.equal(f.workflow.next("TB-01").complete, true);
  assert.equal(fs.existsSync(f.absolute(inputs.submissions)), false);
  p.transcript.evidence_sha256 = "c".repeat(64);
  writeJson(p.transcriptPath, p.transcript);
  assert.equal(f.workflow.validate(id).valid, false);
  assert.throws(() => f.workflow.next("TB-01"), /provenance/);
});


function passedChecks() {
  return Object.fromEntries(CHECKS.map(key => [key, { passed: true, notes: "Compared the source and all four current previews." }]));
}

test("family-specific source inventories audit schematic, table and multipanel specs", () => {
  const hashes = { specSha256: "a".repeat(64), manifestSha256: "b".repeat(64) };
  const checks = passedChecks();
  const schematic = {
    version: 1, kind: "schematic", id: "synthetic-map", title: "Map", description: "Two nodes.", coordinateMode: "schematic",
    nodes: [{ id: "a", label: "A", x: 30, y: 50 }, { id: "b", label: "B", x: 70, y: 50 }],
    connectors: [{ from: "a", to: "b", arrow: "end" }], bands: [], arcs: [], labels: [], review: { status: "draft", reviewer: null }
  };
  const schematicEvidence = { fidelityReview: { version: 1, ...hashes, sourceInventory: { kind: "schematic", layout: "Two labelled circles joined left to right.", nodeCount: 2, connectorCount: 1, bandCount: 0, arcCount: 0, labelCount: 0 }, checks } };
  assert.equal(auditReview(schematic, schematicEvidence, hashes).valid, true);
  schematicEvidence.fidelityReview.sourceInventory.nodeCount = 1;
  assert.equal(auditReview(schematic, schematicEvidence, hashes).valid, false);

  const table = {
    version: 1, kind: "table", id: "synthetic-table", title: "Table", description: "Matrix.", coordinateMode: "schematic",
    columns: ["", "B low", "B high"], rows: [{ label: "A low", cells: ["1, 1", "0, 2"] }, { label: "A high", cells: ["2, 0", "1, 1"] }],
    review: { status: "draft", reviewer: null }
  };
  const tableEvidence = { fidelityReview: { version: 1, ...hashes, sourceInventory: { kind: "table", columns: table.columns, rows: table.rows }, checks } };
  assert.equal(auditReview(table, tableEvidence, hashes).valid, true);

  const one = graphFixture(); one.id = "panel-a"; one.title = "Panel A";
  const two = graphFixture(); two.id = "panel-b"; two.title = "Panel B";
  const multipanel = { version: 1, kind: "multipanel", id: "synthetic-panels", title: "Panels", description: "Two charts.", coordinateMode: "schematic", panels: [one, two], review: { status: "draft", reviewer: null } };
  const panelInventory = panel => ({ axes: { x: panel.axes.x.label, y: panel.axes.y.label }, curves: panel.curves.map(curve => ({ id: curve.id, label: curve.label, shape: curve.shape || "piecewise" })) });
  const multipanelEvidence = { fidelityReview: { version: 1, ...hashes, sourceInventory: { kind: "multipanel", panelCount: 2, panels: [panelInventory(one), panelInventory(two)] }, checks } };
  assert.equal(auditReview(multipanel, multipanelEvidence, hashes).valid, true);
});
