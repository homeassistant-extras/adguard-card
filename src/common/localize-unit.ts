import type { HomeAssistant } from '@homeassistant-extras/hass/types';
import { localize } from '@localize/localize';
import type { TranslationKey } from '@type/locale';
import type { EntityInformation } from '@type/types';

/**
 * Units of the AdGuard Home sensors that are words. Home Assistant sends them
 * in English for every language.
 */
const unitKeys = new Map<string | undefined, TranslationKey>([
  ['queries', 'card.units.queries'],
  ['requests', 'card.units.requests'],
  ['rules', 'card.units.rules'],
]);

/**
 * Translates the unit of an entity if the card has a translation for it.
 * @param hass - The Home Assistant instance
 * @param entity - The entity information
 * @returns A copy with the translated unit, or the same entity if there is nothing to translate
 */
export const localizeUnit = (
  hass: HomeAssistant,
  entity: EntityInformation,
): EntityInformation => {
  const key = unitKeys.get(entity.attributes?.unit_of_measurement);
  if (!key) return entity;

  return {
    ...entity,
    attributes: {
      ...entity.attributes,
      unit_of_measurement: localize(hass, key),
    },
  };
};
