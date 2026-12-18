---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Berserk Lightning Prison"
  - "Berserk Lightning Prison"
  - "5-V-H-BLP"
registry_id: 5-V-H-BLP
attribute_code: "5·Evo·Lightning·cylinder (20)·120 feet·Up to 1 minute"
incantation: "Tunin-Xémulse"
tier: 5
school: Evocation
affinity: V
grade: H
pz_total: 37455.0
pz_quantum: 19109.4
t_e: 5.67
updated: 2026-11-28
---

**Berserk Lightning Prison** (`5-V-H-BLP`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **37,455 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 5.67 and its handling grade at **High**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Berserk Lightning Prison** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-V-H-BLP` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Lightning·cylinder (20)·120 feet·Up to 1 minute` |
| Incantation | *Tunin-Xémulse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | cylinder (20) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 6d10 lightning (mean 33) |
| Injury by tier | T5: 6d10 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

Eight blue pillars of light fall around a 20-foot-radius, 40-foot-high cylinder and fill it with lightning and fire. Creatures inside cannot leave while the pillars stand. A creature that starts its turn inside makes a Dexterity resistance check, taking 6d10 lightning damage and 2d6 fire damage on a failure or half on a success. Each pillar can be destroyed separately; breaking one brings the rest down.

### Mechanism

Eight anchoring pillars pull down charge from storm clouds and close it into a cage, where it moves as snakes of current wrapped in fire.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 (Thorned Thunderbird) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 688 |
| Source figures | no figures given |
| How it was derived or tested | Chip projected the spell's identity during the fight. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Lightning inside the prison, cylinder 20 ft by 40 ft | `33 HP * 0.3 Pz/HP * (2*pi*6.096*12.192 + pi*6.096^2 m^2 = 583.7 m^2) / 0.7 m^2 * 3 triggers` | 24,767 |
| Fire inside the prison, same cylinder | `7 HP * 0.7 Pz/HP * (2*pi*6.096*12.192 + pi*6.096^2 m^2 = 583.7 m^2) / 0.7 m^2 * 3 triggers` | 12,258 |
| Pattern cost | `0.01 × Q5 × (1 + 1.25)` | 430 |

| Quantity | Value |
|---|---|
| Effect energy | 37,025 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **37,455 Pz** (56,182.4 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 1.96 |
| Energy-equivalent tier T_E | 5.67 |
| Handling points | 1.25 |
| Grade score | 1.59 → H |

**Handling flags:** concentration, fragile.

**Assumptions:** Size and dice are chosen; the text shows eight pillars, lightning and fire, electric snakes biting, and the prison collapsing when one pillar broke.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Berserk Lightning Prison (5-V-H-BLP) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Lightning | 5 | `0000000001011` |
| k4 Area | cylinder (20) | 18 | `0000000100101` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Tunin-Xémulse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritunin-Xémulse* · T7: *Mitunin-Xémulse* · T8: *Nitunin-Xémulse* · T9: *Xyitunin-Xémulse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 3→0 | 3 |
| k4 Area | 0→9 2→11 5→1 | 3 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#28df76`.

![[Berserk Lightning Prison (5-V-H-BLP) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Lightning | 0.429 | 0.997 | `#00ff25` (571 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.983 | `#0074ff` (495 nm eq.) | source grid |
| Area | cylinder (20) | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.949 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.57. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Lightning`; the k4 to k6 lines (cylinder (20), 120 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Lightning` |
| Standard spectrometer detection range | 19.35 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Heat, Light, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `3b 1c 2f 2j` (3x Heat, Light, 2x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 6,242 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.96 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 5th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Light and Radiance]], [[Area Destruction]] |
| Element | [[Lightning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|High]] |

Similar workings: [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Dragon's Breath (5-V-L-DSBG)|Dragon's Breath]] (5) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5).


---

## Tactical Assessment

An area lockdown for a single elite or a vehicle, with steady damage while it holds. Its weakness is the pillars: a strong enough blow to one collapses the whole prison.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
