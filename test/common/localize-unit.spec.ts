import { localizeUnit } from '@common/localize-unit';
import type { HomeAssistant } from '@homeassistant-extras/hass/types';
import type { EntityInformation } from '@type/types';
import { expect } from 'chai';
import { restore } from 'sinon';

describe('localize-unit.ts', () => {
  // convert-time.spec.ts replaces localize with a stub, these tests need the real one
  before(() => {
    restore();
  });

  const hass = (language: string) => ({ language }) as any as HomeAssistant;

  const entity = (unit?: string): EntityInformation => ({
    entity_id: 'sensor.adguard_home_parental_control_blocked',
    state: '3',
    translation_key: 'parental_control_blocked',
    attributes: {
      friendly_name: 'Parental control blocked',
      unit_of_measurement: unit,
    },
  });

  it('should translate the units of the AdGuard Home sensors', () => {
    const units = {
      queries: 'Anfragen',
      requests: 'Anfragen',
      rules: 'Regeln',
    };

    for (const [unit, expected] of Object.entries(units)) {
      const result = localizeUnit(hass('de'), entity(unit));
      expect(result.attributes.unit_of_measurement).to.equal(expected);
    }
  });

  it('should keep everything else and not change the original entity', () => {
    const original = entity('requests');
    const result = localizeUnit(hass('de'), original);

    expect(result).to.deep.equal(entity('Anfragen'));
    expect(original).to.deep.equal(entity('requests'));
  });

  it('should fall back to English for unsupported languages', () => {
    const result = localizeUnit(hass('xx'), entity('requests'));
    expect(result.attributes.unit_of_measurement).to.equal('requests');
  });

  it('should return the same entity if there is nothing to translate', () => {
    for (const unit of ['%', 'ms', 'clients', undefined]) {
      const original = entity(unit);
      expect(localizeUnit(hass('de'), original)).to.equal(original);
    }
  });

  it('should handle entities without attributes', () => {
    const original = {
      entity_id: 'switch.adguard_home_protection',
      state: 'on',
    } as any as EntityInformation;
    expect(localizeUnit(hass('de'), original)).to.equal(original);
  });
});
