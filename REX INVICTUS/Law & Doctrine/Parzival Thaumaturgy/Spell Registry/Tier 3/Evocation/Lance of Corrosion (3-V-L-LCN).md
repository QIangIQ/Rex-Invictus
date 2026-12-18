---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/evocation
  - source/wmw
aliases:
  - "3rd Tier Spell: Lance of Corrosion"
  - "Lance of Corrosion"
  - "3-V-L-LCN"
registry_id: 3-V-L-LCN
attribute_code: "3·Evo·Acid·None·120 feet·Instantaneous"
incantation: "Lucid-’mul"
tier: 3
school: Evocation
affinity: V
grade: L
pz_total: 45.4
pz_quantum: 2586.2
t_e: -1.04
updated: 2026-11-28
---

**Lance of Corrosion** (`3-V-L-LCN`) is a 3rd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **45.4 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E -1.04 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Evocation]]
        - **Lance of Corrosion** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-V-L-LCN` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Evo·Acid·None·120 feet·Instantaneous` |
| Incantation | *Lucid-’mul* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 6d8 acid (mean 27) |
| Injury by tier | T3: 6d8 |
| Delivery | aimed ranged working |
| Practitioner lineages | Warlock |

### Effect

A dark spear with a white tip forms in the caster's hand and is thrown at one target, warping space along its path. The caster makes a ranged attack; corrosive force gathers at the tip.

### Mechanism

Corrosive energy is packed into a lance and accelerated; its tip concentrates force onto a small area.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 358, 431 |
| Source figures | other: black or dark green spear with a white tip |
| How it was derived or tested | Field tested in ch 358 as one of the chip-deduced rank 2 models. |
| Base working | [[Acid Arrow (2-V-L-AA)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Conjured lance | `3 kg x 3 Pz/kg` | 9.0 |
| Throw | `0.5 x 3 kg x (100 m/s)^2 / 1500` | 10.0 |
| Acid damage, 1 target | `27 HP x 0.25 Pz/HP x F 0.08` | 0.54 |
| Pattern cost | `0.01 × Q3 × (1 + 0.00)` | 25.9 |

| Quantity | Value |
|---|---|
| Effect energy | 19.5 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **45.4 Pz** (68.1 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.0176 |
| Energy-equivalent tier T_E | -1.04 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Mass, speed and dice chosen; no rating is given in the text.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Lance of Corrosion (3-V-L-LCN) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Acid | 0 | `0000000000001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Lucid-’mul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilucid-’mul* · T5: *Tilucid-’mul* · T6: *Rilucid-’mul* · T7: *Milucid-’mul* · T8: *Nilucid-’mul* · T9: *Xyilucid-’mul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 | 1 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#b49a23`.

![[Lance of Corrosion (3-V-L-LCN) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Acid | 0.071 | 0.974 | `#ff3700` (679 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.956 | `#ff0028` (700 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.992 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.66. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·V·Acid`; the k4 to k6 lines (None, 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·V·Acid` |
| Standard spectrometer detection range | 0.67 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Death, 2x Diminutive and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1D 2E 2f 1j` (2x Heat, Death, 2x Diminutive, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 7.6 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (1.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Acid Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Acid Arrow (2-V-L-AA)|Acid Arrow]] (base) · [[Mostar Corrosive Ball (2-V-L-MCB)|Mostar Corrosive Ball]] (2) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Secondary Energy Air Cannon (3-V-L-SEAC)|Secondary Energy Air Cannon]] (3) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2).


---

## Tactical Assessment

An anti-ward thrown weapon; a Crystal Phase defender can still catch and crush it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
