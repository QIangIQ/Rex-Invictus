---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Void Blade"
  - "Void Blade"
  - "4-P-L-VB"
registry_id: 4-P-L-VB
attribute_code: "4·Evo·Force·None·60 feet·Instantaneous"
incantation: "Vuton-’wyn"
tier: 4
school: Evocation
affinity: P
grade: L
pz_total: 79.1
pz_quantum: 7029.9
t_e: -0.49
updated: 2026-11-28
---

**Void Blade** (`4-P-L-VB`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **79.1 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E -0.49 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Void Blade** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-P-L-VB` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Force·None·60 feet·Instantaneous` |
| Incantation | *Vuton-’wyn* |
| Affinity | P (Pure field construct) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 8d10 force (mean 44) |
| Injury by tier | T4: 8d10 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Dreamforce fog condenses into a flying arc of dark red light that strikes one target for 8d10 force injury on a ranged spell attack. It harms dream creatures that ordinary force cannot touch.

### Mechanism

The field compresses dreamforce into a thin cutting arc that can sever the core of a dream creature.

### Magus World record

| Field | Value |
|---|---|
| Source rank | arcane dreamforce spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 950 |
| Source figures | cast_time: instant; cost: arcane energy; duration: instant; other: harms dream creatures that ordinary force cannot |
| How it was derived or tested | Based on two years of slow analysis of the Nightmare Forest's surface layer. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| dream blade | `44 HP x 0.40 x F 0.5` | 8.8 |
| Pattern cost | `0.01 × Q4 × (1 + 0.00)` | 70.3 |

| Quantity | Value |
|---|---|
| Effect energy | 8.8 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **79.1 Pz** (118.6 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0113 |
| Energy-equivalent tier T_E | -0.49 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Damage 8d10 force chosen. Level 4 chosen for a single-target spell.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Void Blade (4-P-L-VB) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vuton-’wyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivuton-’wyn* · T6: *Rivuton-’wyn* · T7: *Mivuton-’wyn* · T8: *Nivuton-’wyn* · T9: *Xyivuton-’wyn*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#3cce56`.

![[Void Blade (4-P-L-VB) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.999 | `#3bff00` (593 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.982 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.90. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Force`; the k4 to k6 lines (None, 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Force` |
| Standard spectrometer detection range | 0.89 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 2f 1G 3j` (Beyond, Heat, 2x Energy, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 13.2 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (1.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Pure]] (P) |
| Function | [[Precision Strikes]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Mage Sword (7-P-L-MSG)|Mage Sword]] (7) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5).


---

## Tactical Assessment

A precision weapon for operations inside dreamscapes or against psychic constructs.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
