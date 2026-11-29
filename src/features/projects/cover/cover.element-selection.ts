import { getCoverElementDefinition } from "./cover.element-lookup";
import { getAllowedElementIds } from "./cover.validation";
import { pickFrom } from "./cover.random";

import type { CoverElement, } from "./cover.types";
import type { CoverElementFamily } from "./cover.element-types";


export function createCoverElement(
  allowedFamilies: readonly CoverElementFamily[],
  random: () => number,
): CoverElement {
  const eligibleIds = getAllowedElementIds(allowedFamilies);

  if (eligibleIds.length === 0) {
    throw new Error(
      "No eligible cover elements found for the allowed families.",
    );
  }

  const id = pickFrom(eligibleIds, random);
  const definition = getCoverElementDefinition(id);
  const variant = pickFrom(definition.variants, random);

  return {
    id,
    variant,
  } as CoverElement;
}