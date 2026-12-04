---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/evocation
  - source/wmw
aliases:
  - "10th Tier Spell: Ice Age"
  - "Ice Age"
  - "10-V-L-IA"
registry_id: 10-V-L-IA
attribute_code: "10·Evo·Cold·cylinder (150)·1 mile·Instantaneous"
incantation: "Zyulod-Xauyp"
tier: 10
school: Evocation
affinity: V
grade: L
pz_total: 2414836.6
pz_quantum: 2836079.4
t_e: 9.84
updated: 2026-11-28
---

**Ice Age** (`10-V-L-IA`) is a 10th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2.41 MPz Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 9.84 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Evocation]]
        - **Ice Age** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-V-L-IA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Evo·Cold·cylinder (150)·1 mile·Instantaneous` |
| Incantation | *Zyulod-Xauyp* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 1 mile |
| Area | cylinder (150) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 20d6 cold (mean 70) |
| Injury by tier | T10: 20d6 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The air in a 150-foot-radius, 60-foot-high cylinder turns into a blizzard and freezes trees and rock into ice. Creatures there take 20d6 cold injury (Constitution resistance check halves).

### Mechanism

The field pulls heat from a whole region at once, freezing moisture in air, wood and stone.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 985 |
| Source figures | cast_time: chanted; range: large area; cost: legendary slot; other: cast by Lillian |
| How it was derived or tested | None. |
| Base working | [[Ice Storm (4-V-L-ISE)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| cold | `70 HP x 0.90 x (2 pi r h + pi r^2) / 0.7` | 1.06 MPz |
| surface freezing | `5000 kg water x (4186 x 15 + 334000) J/kg / 1500` | 1.32 MPz |
| Pattern cost | `0.01 × Q10 × (1 + 0.00)` | 28,361 |

| Quantity | Value |
|---|---|
| Effect energy | 2.39 MPz Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2.41 MPz Pz** (3,622,254.9 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.851 |
| Energy-equivalent tier T_E | 9.84 |
| Handling points | 0.00 |
| Grade score | -0.08 → L |

**Handling flags:** none.

**Assumptions:** Area and damage chosen since the source says only large area. 5 t of surface water frozen from 15 C.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Ice Age (10-V-L-IA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Cold | 2 | `0000000000101` |
| k4 Area | cylinder (150) | 45 | `0000001011011` |
| k5 Range | 1 mile | 0 | `0000000000001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Zyulod-Xauyp** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 2→12 | 2 |
| k4 Area | 0→9 1→10 3→12 4→0 6→2 | 5 |
| k5 Range | 0→8 | 1 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#9f8662`.

![[Ice Age (10-V-L-IA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| Damage | Cold | 0.214 | 0.734 | `#fffa00` (636 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Area | cylinder (150) | 0.486 | 0.876 | `#00ff76` (554 nm eq.) | RI half-step |
| Range | 1 mile | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 6.38. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·V·Cold`; the k4 to k6 lines (cylinder (150), 1 mile, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·V·Cold` |
| Standard spectrometer detection range | 155.40 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Cold, 2x Death and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1B 2D 2f 1j` (Cold, 2x Death, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 402,473 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (85.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Cold and Ice Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Ice Storm (4-V-L-ISE)|Ice Storm]] (base) · [[Legendary Detonation (10-P-L-LD)|Legendary Detonation]] (10) · [[Meteor Explosion (10-V-L-MET)|Meteor Explosion]] (10) · [[Skyfire Rain (10-V-L-SRY)|Skyfire Rain]] (10) · [[Tornado (10-V-M-TRN)|Tornado]] (10) · [[Iceberg Torrent (4-V-L-ITE)|Iceberg Torrent]] (4) · [[War God's Possession (10-T-M-WGSP)|War God's Possession]] (10) · [[Sun Scorching Nirvana (7-V-L-SSNS)|Sun Scorching Nirvana]] (7) · [[Chain Contingency (10-V-L-CCA)|Chain Contingency]] (10).


---

## Tactical Assessment

Freezes a battlefield solid: engines stall, troops freeze and terrain locks in place.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
