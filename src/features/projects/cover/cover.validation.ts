import type { CoverElement, CoverElementId } from "./cover.types.ts";
import type { CoverElementFamily } from "./cover.element-types.ts";
import { ELEMENT_FAMILY_BY_ID, getCoverElementDefinition } from "./cover.element-lookup";



export function getElementFamily(
    elementId: CoverElementId,
): CoverElementFamily {
    return ELEMENT_FAMILY_BY_ID[elementId];
}

export function isElementFamilyAllowed(
    elementId: CoverElementId,
    allowedFamilies: readonly CoverElementFamily[],
): boolean {
    const family = getElementFamily(elementId);

    return allowedFamilies.includes(family);
}

export function isElementVariantValid(
    element: CoverElement,
): boolean {
    const definition = getCoverElementDefinition(element.id);

    return definition.variants.includes(element.variant);
}

export function areElementDetailsValid(
    element: CoverElement,
): boolean {
    const definition = getCoverElementDefinition(element.id);
    const details = definition.details;

    if (!details) {
        return !element.details || element.details.length === 0;
    }

    return (element.details ?? []).every((detail) =>
        details.includes(detail),
    );
}

export function isCoverElementValid(
    element: CoverElement,
    allowedFamilies: readonly CoverElementFamily[],
): boolean {
    return (
        isElementFamilyAllowed(element.id, allowedFamilies) &&
        isElementVariantValid(element) &&
        areElementDetailsValid(element)
    );
}

export function getAllowedElementIds(
    allowedFamilies: readonly CoverElementFamily[],
): CoverElementId[] {
    return Object.entries(ELEMENT_FAMILY_BY_ID)
        .filter(([, family]) => allowedFamilies.includes(family))
        .map(([elementId]) => elementId as CoverElementId);
}
