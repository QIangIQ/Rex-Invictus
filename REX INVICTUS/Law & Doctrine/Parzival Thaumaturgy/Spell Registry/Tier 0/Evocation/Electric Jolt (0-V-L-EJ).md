---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-0
  - spell/evocation
  - source/wmw
aliases:
  - "Cantrip Spell: Electric Jolt"
  - "Electric Jolt"
  - "0-V-L-EJ"
registry_id: 0-V-L-EJ
attribute_code: "0·Evo·Lightning·None·30 feet·Instantaneous"
incantation: "Cunin-’usin"
tier: 0
school: Evocation
affinity: V
grade: L
pz_total: 1.6
pz_quantum: 128.8
t_e: -4.40
updated: 2026-11-28
---

**Electric Jolt** (`0-V-L-EJ`) is a Cantrip (Tier 0) working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1.6 Pz** against a slot quantum of 129 Pz, which puts its energy-equivalent tier at T_E -4.40 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 0 Workings]]
      - [[Evocation]]
        - **Electric Jolt** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `0-V-L-EJ` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `0·Evo·Lightning·None·30 feet·Instantaneous` |
| Incantation | *Cunin-’usin* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | Cantrip (Tier 0) |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 30 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 1d3 lightning (mean 2) |
| Injury by tier | T0: 1d3 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A small spark leaps to one creature within range as a ranged attack, dealing 1d3 lightning damage on a hit.

### Mechanism

The field drives a short spark across the gap to the target.

### Magus World record

| Field | Value |
|---|---|
| Source rank | World of Gods level 0 (Weave) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 799 |
| Source figures | no figures given |
| How it was derived or tested | Unlocked by Rank 0 Weave 100%. |
| Base working | [[Shocking Grasp (0-V-L-SG)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Small spark on one target | `2 HP * 0.3 Pz/HP * F 0.5` | 0.3 |
| Pattern cost | `0.01 × Q0 × (1 + 0.00)` | 1.3 |

| Quantity | Value |
|---|---|
| Effect energy | 0.3 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1.6 Pz** (2.4 kJ) |
| Slot quantum Q0 | 129 Pz |
| Field gain (draw / quantum) | 0.0123 |
| Energy-equivalent tier T_E | -4.40 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Range and dice follow the usual form of this cantrip in the Weave; the source only lists it among rank 0 spells.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Electric Jolt (0-V-L-EJ) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 0 | 0 | `0000000000001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Lightning | 5 | `0000000001011` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 30 feet | 5 | `0000000001011` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Cunin-’usin** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T1: *Sicunin-’usin* · T2: *Hicunin-’usin* · T3: *Licunin-’usin* · T4: *Vicunin-’usin* · T5: *Ticunin-’usin* · T6: *Ricunin-’usin* · T7: *Micunin-’usin* · T8: *Nicunin-’usin* · T9: *Xyicunin-’usin*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 | 1 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#889331`.

![[Electric Jolt (0-V-L-EJ) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 0 | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| Damage | Lightning | 0.429 | 0.912 | `#00ff25` (571 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| Range | 30 feet | 0.294 | 0.958 | `#91ff00` (612 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 0.20. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `0·V·Lightning`; the k4 to k6 lines (None, 30 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `0·V·Lightning` |
| Standard spectrometer detection range | 0.13 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 6.4 Pz (0.05 × Q0) |
| Counter drawn cold (all six layers) | 12.9 Pz (0.10 × Q0) |
| Unravel after completion | 12.9 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Heat, Light, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `3b 1c 2f 2j` (3x Heat, Light, 2x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 0.265 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the Cantrip (Tier 0) quantum of 129 Pz (1.2% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at Cantrip (Tier 0) up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 0 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Lightning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Shocking Grasp (0-V-L-SG)|Shocking Grasp]] (base) · [[Lightning Lure (0-V-L-LLH)|Lightning Lure]] (0) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2) · [[Mostar Corrosive Ball (2-V-L-MCB)|Mostar Corrosive Ball]] (2) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2).


---

## Tactical Assessment

A harassment and wake-up shock; it can also short out small electronics at close range.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 0 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
