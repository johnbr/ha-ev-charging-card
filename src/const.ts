export const CARD_VERSION = '0.4.0'; // x-release-please-version

export const CARD_TYPE = 'ev-charging-card';
export const EDITOR_TYPE = 'ev-charging-card-editor';

export const DEFAULT_TITLE_MAP: Record<string, string> = {
  Supercharger: 'Supercharging',
  Fast: 'Supercharging',
  CHAdeMO: 'DC Fast Charging',
  Combo: 'DC Fast Charging',
  GB: 'DC Fast Charging',
  AC: 'Charging',
  default: 'Charging',
};

// charging_type states that mean a DC fast charger. On anything else (AC,
// or no charging_type at all) the card shows voltage × current instead of kW
// when both `voltage` and `current` are configured and reading above zero.
export const DC_CHARGING_TYPES = new Set(['Supercharger', 'Fast', 'CHAdeMO', 'Combo', 'GB']);

export const DEFAULT_IDLE_TITLE = 'Not Plugged In';

// Decimal places shown for the current state-of-charge label (e.g. 19.2%).
export const DEFAULT_SOC_PRECISION = 1;
export const DEFAULT_ENERGY_PRECISION = 1;

export const ACTIVE_CHARGING_STATES = new Set([
  'on',
  'true',
  'charging',
  'starting',
]);

export const UNAVAILABLE_STATES = new Set(['unavailable', 'unknown', 'none', '']);
