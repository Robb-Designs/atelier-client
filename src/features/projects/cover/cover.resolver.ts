import { COVER_COMPOSITIONS } from "./cover.compositions";
import { createSeededRandom, pickFrom } from "./cover.random";
import { isCoverElementValid } from "./cover.validation";
import { createCoverElement } from "./cover.element-selection";

import type { CoverRecipe, ResolvedCoverComposition, } from "./cover.types";


export function resolveCoverComposition(
    recipe: CoverRecipe,
): ResolvedCoverComposition {
    const composition = COVER_COMPOSITIONS[recipe.composition];

    if (!composition) {
        throw new Error(
            `Unknown cover composition: ${recipe.composition}`,
        );
    }

    if (
        !isCoverElementValid(
            recipe.elements.hero,
            composition.slots.hero.allowedFamilies,
        )
    ) {
        throw new Error(
            `Invalid hero element for composition: ${recipe.composition}`,
        );
    }

    if (
        recipe.elements.supporting &&
        !isCoverElementValid(
            recipe.elements.supporting,
            composition.slots.supporting.allowedFamilies,
        )
    ) {
        throw new Error(
            `Invalid supporting element for composition: ${recipe.composition}`,
        );
    }

    if (
        recipe.elements.accent &&
        !isCoverElementValid(
            recipe.elements.accent,
            composition.slots.accent.allowedFamilies,
        )
    ) {
        throw new Error(
            `Invalid accent element for composition: ${recipe.composition}`,
        );
    }

    const random = createSeededRandom(recipe.seed);

    const supportingElement =
        recipe.elements.supporting === undefined
            ? createCoverElement(
                composition.slots.supporting.allowedFamilies,
                random,
            )
            : recipe.elements.supporting;

    const accentElement =
        recipe.elements.accent === undefined
            ? createCoverElement(
                composition.slots.accent.allowedFamilies,
                random,
            )
            : recipe.elements.accent;

    const heroPlacement = pickFrom(
        composition.slots.hero.placementZones,
        random,
    );

    const heroSize = pickFrom(
        composition.slots.hero.sizeRange,
        random,
    );

    const hero = {
        element: recipe.elements.hero,
        placement: heroPlacement,
        size: heroSize,
        bleed: composition.slots.hero.bleed,
    };

    const supporting = supportingElement
        ? {
            element: supportingElement,
            placement: pickFrom(
                composition.slots.supporting.placementZones,
                random,
            ),
            size: pickFrom(
                composition.slots.supporting.sizeRange,
                random,
            ),
            bleed: composition.slots.supporting.bleed,
        }
        : undefined;

    const accent = accentElement
        ? {
            element: accentElement,
            placement: pickFrom(
                composition.slots.accent.placementZones,
                random,
            ),
            size: pickFrom(
                composition.slots.accent.sizeRange,
                random,
            ),
            bleed: composition.slots.accent.bleed,
        }
        : undefined;

    return {
        composition: recipe.composition,
        textZone: composition.textZone,
        hero,
        supporting,
        accent,
    };
}