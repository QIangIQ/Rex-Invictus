---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-7
  - spell/evocation
  - source/wmw
aliases:
  - "7th Tier Spell: Mage Sword"
  - "Mage Sword"
  - "7-P-L-MSG"
  - "Mage Sword (divine)"
registry_id: 7-P-L-MSG
attribute_code: "7·Evo·Force·None·Self·Up to 1 minute"
incantation: "Muton-’porse"
tier: 7
school: Evocation
affinity: P
grade: L
pz_total: 4438.2
pz_quantum: 141200.1
t_e: 3.54
updated: 2026-11-28
---

**Mage Sword** (`7-P-L-MSG`) is a 7th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **4,438 Pz** against a slot quantum of 141,200 Pz, which puts its energy-equivalent tier at T_E 3.54 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 7 Workings]]
      - [[Evocation]]
        - **Mage Sword** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `7-P-L-MSG` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `7·Evo·Force·None·Self·Up to 1 minute` |
| Incantation | *Muton-’porse* |
| Affinity | P (Pure field construct) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 7th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 20d10 force (mean 110) |
| Injury by tier | T7: 20d10 |
| Delivery | aimed melee working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

An enormous sword of force shining with divine force appears in the caster's hand. Wielded by hand, each strike deals 20d10 force injury on a melee spell attack and can cleave terrain behind the target.

### Mechanism

The field holds a long blade of force charged with divine force, swung by the caster's arm and able to split rock along its path.

### Magus World record

| Field | Value |
|---|---|
| Source rank | World of Gods level 7 (Weave) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1006 |
| Source figures | cost: divine force; other: grabbed by hand instead of controlled by spirit |
| How it was derived or tested | None. |
| Base working | [[Arcane Sword (7-P-L-ASC)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| blade strike | `110 HP x 0.40 x F 0.08` | 3.5 |
| terrain cleaving | `2e4 m^2 x 200 J/m^2 / 1500` | 2,667 |
| [upkeep] blade field | `0.05 Pz/s x 60 s` | 3.0 |
| Pattern cost | `0.01 × Q7 × (1 + 0.25)` | 1,765 |

| Quantity | Value |
|---|---|
| Effect energy | 2,670 Pz |
| Upkeep energy | 3.0 Pz (0.05 Pz/s) |
| **Total draw** | **4,438 Pz** (6,657.3 kJ) |
| Slot quantum Q7 | 141,200 Pz |
| Field gain (draw / quantum) | 0.0314 |
| Energy-equivalent tier T_E | 3.54 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Mountain split taken as a 200 m by 100 m cut at 200 J/m^2. Damage chosen. Level 7 Weave spell.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Mage Sword (7-P-L-MSG) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 7 | 7 | `0000000001111` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Muton-’porse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T8: *Nimuton-’porse* · T9: *Xyimuton-’porse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 3→2 | 4 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#0ba0b7`.

![[Mage Sword (7-P-L-MSG) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 7 | 0.700 | 1.000 | `#005eff` (490 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.943 | `#3bff00` (593 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 1.000 | `#0074ff` (495 nm eq.) | source grid |
| Range | Self | 0.706 | 1.000 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.65. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `7·V·Force`; the k4 to k6 lines (None, Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `7·V·Force` |
| Standard spectrometer detection range | 6.66 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 7,060 Pz (0.05 × Q7) |
| Counter drawn cold (all six layers) | 14,120 Pz (0.10 × Q7) |
| Unravel after completion | 14,121 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 2f 1G 3j` (Beyond, Heat, 2x Energy, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 740 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 7th Tier quantum of 141,200 Pz (3.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 7th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 7 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Pure]] (P) |
| Function | [[Precision Strikes]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Arcane Sword (7-P-L-ASC)|Arcane Sword]] (base) · [[Shattering Fist (9-P-L-SFT)|Shattering Fist]] (9) · [[Singularity (7-P-L-SNG)|Singularity]] (7) · [[Void Blade (4-P-L-VB)|Void Blade]] (4) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Lance of Longinus (8-V-L-LL)|Lance of Longinus]] (8) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5).


---

## Tactical Assessment

A demigod's melee weapon that cuts through cover and fortifications as well as the target.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 7 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
