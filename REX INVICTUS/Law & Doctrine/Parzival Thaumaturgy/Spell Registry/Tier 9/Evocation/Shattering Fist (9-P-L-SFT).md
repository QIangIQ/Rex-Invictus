---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-9
  - spell/evocation
  - source/wmw
aliases:
  - "9th Tier Spell: Shattering Fist"
  - "Shattering Fist"
  - "9-P-L-SFT"
  - "Shattering Fist / Shattering Palm / Crushing Palm"
registry_id: 9-P-L-SFT
attribute_code: "9·Evo·Force·None·120 feet·Instantaneous"
incantation: "Xyuton-’mul"
tier: 9
school: Evocation
affinity: P
grade: L
pz_total: 10522.4
pz_quantum: 1043335.3
t_e: 4.40
updated: 2026-11-28
---

**Shattering Fist** (`9-P-L-SFT`) is a 9th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **10,522 Pz** against a slot quantum of 1.04 MPz Pz, which puts its energy-equivalent tier at T_E 4.40 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 9 Workings]]
      - [[Evocation]]
        - **Shattering Fist** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `9-P-L-SFT` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `9·Evo·Force·None·120 feet·Instantaneous` |
| Incantation | *Xyuton-’mul* |
| Affinity | P (Pure field construct) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 9th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 20d10 force (mean 110) |
| Injury by tier | T9: 20d10 |
| Resistance check | strength; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer, Cleric |

### Effect

Divine force forms a huge golden fist with clear runes that strikes one creature for 20d10 force injury and hurls it away. A Strength resistance check halves the injury.

### Mechanism

The field shapes divine force into a solid fist that hits like living flesh and transfers its momentum to the target.

### Magus World record

| Field | Value |
|---|---|
| Source rank | divine-force-imbued spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1003, 1006, 1017, 1150 |
| Source figures | cast_time: instant; cost: divine force; duration: instant; other: Ultimate Shattering Palm used against Shargaas |
| How it was derived or tested | None. |
| Base working | [[Arcane Hand (5-P-L-AH)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| strike | `110 HP x 0.40 x F 1.0` | 44.0 |
| launch | `0.5 x 150 kg x (30 m/s)^2 / 1500` | 45.0 |
| Pattern cost | `0.01 × Q9 × (1 + 0.00)` | 10,433 |

| Quantity | Value |
|---|---|
| Effect energy | 89.0 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **10,522 Pz** (15,783.5 kJ) |
| Slot quantum Q9 | 1.04 MPz Pz |
| Field gain (draw / quantum) | 0.0101 |
| Energy-equivalent tier T_E | 4.40 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Level 9 from Crushing Hand. Damage chosen; demigod 150 kg thrown at 30 m/s. Divine force replaces arcane energy.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shattering Fist (9-P-L-SFT) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 9 | 9 | `0000000010011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Xyuton-’mul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 4→3 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8d9061`.

![[Shattering Fist (9-P-L-SFT) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 9 | 0.900 | 1.000 | `#b600ff` (430 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.863 | `#3bff00` (593 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.923 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.667 | `#ff0028` (700 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.770 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.02. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `9·V·Force`; the k4 to k6 lines (None, 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `9·V·Force` |
| Standard spectrometer detection range | 10.26 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 52,167 Pz (0.05 × Q9) |
| Counter drawn cold (all six layers) | 104,334 Pz (0.10 × Q9) |
| Unravel after completion | 104,334 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 2f 1G 3j` (Beyond, Heat, 2x Energy, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,754 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 9th Tier quantum of 1.04 MPz Pz (1.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 9th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 9 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Pure]] (P) |
| Function | [[Precision Strikes]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Arcane Hand (5-P-L-AH)|Arcane Hand]] (base) · [[Mage Sword (7-P-L-MSG)|Mage Sword]] (7) · [[Singularity (7-P-L-SNG)|Singularity]] (7) · [[Lance of Longinus (8-V-L-LL)|Lance of Longinus]] (8) · [[Legendary Detonation (10-P-L-LD)|Legendary Detonation]] (10) · [[Void Blade (4-P-L-VB)|Void Blade]] (4) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5).


---

## Tactical Assessment

Knocks a demigod or armoured vehicle out of position so other attacks can land.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 9 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
