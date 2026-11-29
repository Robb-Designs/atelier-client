import { COVER_ELEMENTS } from "./cover.elements.ts";
import type { CoverElement, CoverElementId } from "./cover.types.ts";
import type { CoverElementFamily } from "./cover.element-types.ts";
import { ELEMENT_FAMILY_BY_ID } from "./cover.element-lookup";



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
    const family = getElementFamily(element.id);
    const definition = COVER_ELEMENTS[family][element.id];

    return (
        definition.variants as readonly string[]
    ).includes(element.variant);
}

export function areElementDetailsValid(
    element: CoverElement,
): boolean {
    const family = getElementFamily(element.id);
    const definition = COVER_ELEMENTS[family][element.id];

    if (!definition.details) {
        return !element.details || element.details.length === 0;
    }

    return (element.details ?? []).every((detail) =>
        (definition.details as readonly string[]).includes(detail),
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
