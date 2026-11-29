import { COVER_ELEMENTS } from "./cover.elements.ts";
import type { CoverElementId } from "./cover.types.ts";
import type { CoverElementCatalog, CoverElementDefinition, CoverElementFamily } from "./cover.element-types.ts";



function createElementFamilyLookup() {
  const lookup: Partial<Record<CoverElementId, CoverElementFamily>> = {};

  for (const [family, elements] of Object.entries(COVER_ELEMENTS)) {
    for (const elementId of Object.keys(elements)) {
      if (elementId in lookup) {
        throw new Error(
          `Duplicate cover element "${elementId}" found in family "${family}".`,
        );
      }

      lookup[elementId as CoverElementId] =
        family as CoverElementFamily;
    }
  }

  return lookup as Record<CoverElementId, CoverElementFamily>;
}

export const ELEMENT_FAMILY_BY_ID = createElementFamilyLookup();

export function getCoverElementDefinition(
  elementId: CoverElementId,
): CoverElementDefinition {
  const catalog: CoverElementCatalog = COVER_ELEMENTS;

  if (!Object.hasOwn(ELEMENT_FAMILY_BY_ID, elementId)) {
    throw new Error(`Unknown cover element: "${elementId}".`);
  }

  const family = ELEMENT_FAMILY_BY_ID[elementId];
  if (!Object.hasOwn(catalog, family) || !Object.hasOwn(catalog[family], elementId)) {
    throw new Error(`Cover element "${elementId}" is missing from family "${family}".`);
  }

  const definition = catalog[family][elementId];
  if (!definition) {
    throw new Error(`Cover element "${elementId}" is missing from family "${family}".`);
  }

  return definition;
}
