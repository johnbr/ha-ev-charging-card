# TODO

## Add a `cost` option (session cost beside the title)

**Status:** deferred (2026-10-12). Nothing started.

**Why it is open.** The home dashboards show the running cost of a home charge
as "Charging $0.89". The card has no option for it, so `~/repo/ha` adds it with
card_mod: a live-templated `.title::after` on `main.yaml` / `main.beta.yaml`,
reading `sensor.roadrunner_home_charge_cost` (`packages/ev_charge_cost.yaml`)
and hidden unless that sensor's `active` attribute is true. It works, but it
leans on the card's internal `.title` class and on card-mod being installed.

**Sketch**
- New optional config `cost: <entity>`, plus an editor selector
  (`sensor`, device_class `monetary`).
- Render the formatted amount after the title text, in
  `var(--primary-text-color)` with a small left margin, only while charging.
- Format with the entity's `unit_of_measurement` (USD → `$0.89`), 2 decimals,
  ideally via `Intl.NumberFormat` and `hass.locale`.
- A way to hide it when there is no price (Supercharging is free here): either
  hide when the entity is `unavailable`/`unknown`, or an optional
  `cost_visible` entity/attribute. The HA side would then publish
  `unavailable` when not charging at home, instead of an `active` attribute.
- Release, bump through HACS, then drop the card_mod block from both main
  dashboards and update `~/repo/ha`'s CLAUDE.md row for `ev_charge_cost.yaml`.
