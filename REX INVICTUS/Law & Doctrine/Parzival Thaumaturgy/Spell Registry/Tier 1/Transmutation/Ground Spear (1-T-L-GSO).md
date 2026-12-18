---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-1
  - spell/transmutation
  - source/wmw
aliases:
  - "1st Tier Spell: Ground Spear"
  - "Ground Spear"
  - "1-T-L-GSO"
registry_id: 1-T-L-GSO
attribute_code: "1·Tra·Piercing·None·60 feet·Instantaneous"
incantation: "Sieix-’wyn"
tier: 1
school: Transmutation
affinity: T
grade: L
pz_total: 21.4
pz_quantum: 350.0
t_e: -1.79
updated: 2026-11-28
---

**Ground Spear** (`1-T-L-GSO`) is a 1st Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **21.4 Pz** against a slot quantum of 350 Pz, which puts its energy-equivalent tier at T_E -1.79 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 1 Workings]]
      - [[Transmutation]]
        - **Ground Spear** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `1-T-L-GSO` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `1·Tra·Piercing·None·60 feet·Instantaneous` |
| Incantation | *Sieix-’wyn* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 1st Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 3d8 piercing (mean 13.5) |
| Injury by tier | T1: 3d8 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A spear of compacted earth drives up from the ground under one creature within 20 metres. The target makes a Dexterity save, taking half on a success.

### Mechanism

The field compacts soil into a hard cone about 1.2 m long and drives it upward at speed, concentrating impact on a single point.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 0 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 89, 90, 91 |
| Source figures | range: 20 m limit; cost: part of 5 spiritual force and 5 magic power with Shapeshifting |
| How it was derived or tested | A rival acolyte inferred the cast distance (20 m, the spell's limit) from the corpse. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Compacting and shaping the earth spear | `5.7 kg x 3 Pz/kg` | 17.1 |
| Driving the spear upward | `0.5 x 5.7 kg x (15 m/s)^2 / 1500` | 0.427 |
| Piercing damage, 1 target | `13.5 HP x 0.35 Pz/HP x F 0.08` | 0.378 |
| Pattern cost | `0.01 × Q1 × (1 + 0.00)` | 3.5 |

| Quantity | Value |
|---|---|
| Effect energy | 17.9 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **21.4 Pz** (32.1 kJ) |
| Slot quantum Q1 | 350 Pz |
| Field gain (draw / quantum) | 0.0612 |
| Energy-equivalent tier T_E | -1.79 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Spear 1.2 m long with 10 cm base (5.7 kg), speed 15 m/s and damage dice chosen; only the 20 m limit is in the text.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Ground Spear (1-T-L-GSO) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 1 | 1 | `0000000000011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | Piercing | 8 | `0000000010001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Sieix-’wyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T2: *Hisieix-’wyn* · T3: *Lisieix-’wyn* · T4: *Visieix-’wyn* · T5: *Tisieix-’wyn* · T6: *Risieix-’wyn* · T7: *Misieix-’wyn* · T8: *Nisieix-’wyn* · T9: *Xyisieix-’wyn*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 | 2 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 4→1 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#897893`.

![[Ground Spear (1-T-L-GSO) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 1 | 0.100 | 1.000 | `#ff5d00` (670 nm eq.) | source grid |
| Damage | Piercing | 0.571 | 0.895 | `#00ffec` (529 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.741 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.995 | `#ff0028` (700 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.888 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.33. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `1·T·Piercing`; the k4 to k6 lines (None, 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `1·T·Piercing` |
| Standard spectrometer detection range | 0.46 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 17.5 Pz (0.05 × Q1) |
| Counter drawn cold (all six layers) | 35.0 Pz (0.10 × Q1) |
| Unravel after completion | 35.0 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Cold, Hopelessness, Movement and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1B 1d 2h 1I 2j` (Beyond, Cold, Life, 2x Flexibility, Hopelessness, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 3.6 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 1st Tier quantum of 350 Pz (6.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 1st Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 1 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Precision Strikes]] |
| Element | [[Piercing Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Crimson Palm (2-T-L-CPI)|Crimson Palm]] (2) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Umbra's Hand (1-N-L-USH)|Umbra's Hand]] (1) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Derkoff Spirit Enticing Spell (2-E-M-DSES)|Derkoff Spirit Enticing Spell]] (2) · [[Electric Jolt (0-V-L-EJ)|Electric Jolt]] (0).


---

## Tactical Assessment

Works from cover at the edge of its 20 m limit; useful against dug-in troops and soft-skinned vehicles from below.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 1 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
