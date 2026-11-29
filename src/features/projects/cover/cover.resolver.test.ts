import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { createServer } from "vite";

import type { ViteDevServer } from "vite";
import type { CoverElement, CoverRecipe } from "./cover.types.ts";

let server: ViteDevServer;
let resolveCoverComposition: typeof import("./cover.resolver.ts").resolveCoverComposition;
let isCoverElementValid: typeof import("./cover.validation.ts").isCoverElementValid;
let getAllowedElementIds: typeof import("./cover.validation.ts").getAllowedElementIds;
let getCoverElementDefinition: typeof import("./cover.element-lookup.ts").getCoverElementDefinition;
let elementFamilyById: typeof import("./cover.element-lookup.ts").ELEMENT_FAMILY_BY_ID;
let createCoverElement: typeof import("./cover.element-selection.ts").createCoverElement;
let compositions: typeof import("./cover.compositions.ts").COVER_COMPOSITIONS;

before(async () => {
  server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true },
    appType: "custom",
  });

  ({ resolveCoverComposition } = await server.ssrLoadModule(
    "/src/features/projects/cover/cover.resolver.ts",
  ));
  ({ isCoverElementValid, getAllowedElementIds } = await server.ssrLoadModule(
    "/src/features/projects/cover/cover.validation.ts",
  ));
  ({ getCoverElementDefinition, ELEMENT_FAMILY_BY_ID: elementFamilyById } = await server.ssrLoadModule(
    "/src/features/projects/cover/cover.element-lookup.ts",
  ));
  ({ createCoverElement } = await server.ssrLoadModule(
    "/src/features/projects/cover/cover.element-selection.ts",
  ));
  ({ COVER_COMPOSITIONS: compositions } = await server.ssrLoadModule(
    "/src/features/projects/cover/cover.compositions.ts",
  ));
});

after(async () => {
  if (server) await server.close();
});

function recipe(): CoverRecipe {
  return {
    version: 1,
    seed: "atelier-test",
    palette: "olive-linen",
    background: "flat",
    composition: "framed",
    elements: { hero: { id: "leaf", variant: "broad" } },
  };
}

test("the same recipe and seed produce identical compositions", () => {
  const input = recipe();
  assert.deepEqual(resolveCoverComposition(input), resolveCoverComposition(input));
});

test("a fixed set of different seeds can produce different compositions", () => {
  const results = ["one", "two", "three", "four"].map((seed) =>
    resolveCoverComposition({ ...recipe(), seed }),
  );
  assert.ok(results.some((result) => !isDeepStrictEqual(result, results[0])));
});

test("seeded compositions retain their baseline outputs", () => {
  const expected = [
    { seed: "one", hero: ["left", "large"], supporting: ["wave", "flowing", "bottom-right", "small"], accent: ["rectangle", "grid", "bottom-right", "small"] },
    { seed: "two", hero: ["left", "medium"], supporting: ["petal", "single", "bottom", "medium"], accent: ["blob", "irregular", "bottom-right", "small"] },
    { seed: "three", hero: ["top-left", "medium"], supporting: ["circle", "outlined", "bottom", "small"], accent: ["silhouette", "nested", "top", "small"] },
    { seed: "four", hero: ["top-left", "large"], supporting: ["circle", "outlined", "bottom-right", "medium"], accent: ["rectangle", "grid", "top", "small"] },
  ];

  for (const baseline of expected) {
    const result = resolveCoverComposition({ ...recipe(), seed: baseline.seed });
    assert.ok(result.supporting);
    assert.ok(result.accent);
    assert.deepEqual([result.hero.placement, result.hero.size], baseline.hero);
    assert.deepEqual(
      [result.supporting.element.id, result.supporting.element.variant, result.supporting.placement, result.supporting.size],
      baseline.supporting,
    );
    assert.deepEqual(
      [result.accent.element.id, result.accent.element.variant, result.accent.placement, result.accent.size],
      baseline.accent,
    );
    assert.equal(result.composition, "framed");
    assert.equal(result.textZone, "interior");
    assert.deepEqual(result.hero.element, recipe().elements.hero);
    assert.equal(result.hero.bleed, "allowed");
    assert.equal(result.supporting.bleed, "allowed");
    assert.equal(result.accent.bleed, "forbidden");
  }
});

test("catalog definitions are accessible for all four families", () => {
  assert.deepEqual(getCoverElementDefinition("leaf").variants, ["broad", "elongated", "rounded"]);
  assert.deepEqual(getCoverElementDefinition("blob").details, ["grain"]);
  assert.deepEqual(getCoverElementDefinition("circle").details, ["inner-ring"]);
  assert.deepEqual(getCoverElementDefinition("sculpture").details, ["shading"]);
});

test("unknown IDs and inconsistent family mappings fail explicitly", () => {
  // @ts-expect-error Deliberately test malformed runtime input.
  assert.throws(() => getCoverElementDefinition("unknown"), /Unknown cover element: "unknown"/);
  const originalFamily = elementFamilyById.leaf;
  try {
    elementFamilyById.leaf = "organic";
    assert.throws(() => getCoverElementDefinition("leaf"), /missing from family "organic"/);
  } finally {
    elementFamilyById.leaf = originalFamily;
  }
});

test("validation checks variants and optional details against catalog definitions", () => {
  const families = ["botanical", "organic", "geometric", "abstract"] as const;
  assert.ok(isCoverElementValid({ id: "leaf", variant: "broad", details: ["veins"] }, families));
  assert.ok(isCoverElementValid({ id: "stem", variant: "curved" }, families));
  // @ts-expect-error Deliberately test an invalid detail at the runtime boundary.
  assert.equal(isCoverElementValid({ id: "leaf", variant: "broad", details: ["grain"] }, families), false);
  // @ts-expect-error Deliberately test a detail on an element without details.
  assert.equal(isCoverElementValid({ id: "stem", variant: "curved", details: ["veins"] }, families), false);
  // @ts-expect-error Deliberately test an invalid variant at the runtime boundary.
  assert.equal(isCoverElementValid({ id: "blob", variant: "broad" }, families), false);
});

test("family filtering and element generation retain catalog order", () => {
  assert.deepEqual(getAllowedElementIds(["geometric"]), ["circle", "arch", "rectangle"]);
  let calls = 0;
  const element = createCoverElement(["geometric"], () => {
    calls += 1;
    return 0;
  });
  assert.deepEqual(element, { id: "circle", variant: "solid" });
  assert.equal(calls, 2);
  assert.throws(() => createCoverElement([], () => 0), /No eligible cover elements/);
});

test("a provided supporting element is preserved", () => {
  const input = recipe();
  const supporting: CoverElement = { id: "blob", variant: "rounded", details: ["grain"] };
  input.elements.supporting = supporting;
  assert.deepEqual(resolveCoverComposition(input).supporting?.element, supporting);
});

test("a provided accent element is preserved", () => {
  const input = recipe();
  const accent: CoverElement = { id: "circle", variant: "outlined", details: ["inner-ring"] };
  input.elements.accent = accent;
  assert.deepEqual(resolveCoverComposition(input).accent?.element, accent);
});

test("undefined supporting generates an allowed element", () => {
  const input = recipe();
  input.elements.supporting = undefined;
  input.elements.accent = null;
  const supporting = resolveCoverComposition(input).supporting;
  assert.ok(supporting);
  assert.ok(isCoverElementValid(supporting.element, compositions.framed.slots.supporting.allowedFamilies));
});

test("undefined accent generates an allowed element", () => {
  const input = recipe();
  input.elements.supporting = null;
  input.elements.accent = undefined;
  const accent = resolveCoverComposition(input).accent;
  assert.ok(accent);
  assert.ok(isCoverElementValid(accent.element, compositions.framed.slots.accent.allowedFamilies));
});

test("null supporting is omitted", () => {
  const input = recipe();
  input.elements.supporting = null;
  assert.equal(resolveCoverComposition(input).supporting, undefined);
});

test("null accent is omitted", () => {
  const input = recipe();
  input.elements.accent = null;
  assert.equal(resolveCoverComposition(input).accent, undefined);
});

test("an invalid hero variant is rejected", () => {
  const input = recipe();
  // @ts-expect-error Deliberately simulate an invalid recipe at the runtime boundary.
  input.elements.hero = { id: "leaf", variant: "invalid" };
  assert.throws(() => resolveCoverComposition(input), /Invalid hero element/);
});

test("a supporting element from a disallowed family is rejected", () => {
  const input = recipe();
  input.elements.supporting = { id: "sculpture", variant: "rounded" };
  assert.throws(() => resolveCoverComposition(input), /Invalid supporting element/);
});

test("an invalid accent variant is rejected", () => {
  const input = recipe();
  // @ts-expect-error Deliberately simulate an invalid recipe at the runtime boundary.
  input.elements.accent = { id: "circle", variant: "invalid" };
  assert.throws(() => resolveCoverComposition(input), /Invalid accent element/);
});

test("an unknown composition is rejected", () => {
  const input = recipe();
  // @ts-expect-error Deliberately simulate an unknown composition at the runtime boundary.
  input.composition = "unknown";
  assert.throws(() => resolveCoverComposition(input), /Unknown cover composition: unknown/);
});
