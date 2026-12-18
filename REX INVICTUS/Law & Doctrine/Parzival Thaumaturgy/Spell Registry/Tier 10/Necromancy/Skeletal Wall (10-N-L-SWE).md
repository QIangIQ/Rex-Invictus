---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/necromancy
  - source/wmw
aliases:
  - "10th Tier Spell: Skeletal Wall"
  - "Skeletal Wall"
  - "10-N-L-SWE"
registry_id: 10-N-L-SWE
attribute_code: "10·Nec·None·line (100)·120 feet·Up to 10 minutes"
incantation: "Zyou’-Lomully"
tier: 10
school: Necromancy
affinity: N
grade: L
pz_total: 75051.0
pz_quantum: 2836079.4
t_e: 6.37
updated: 2026-11-28
---

**Skeletal Wall** (`10-N-L-SWE`) is a 10th Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **75,051 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 6.37 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Necromancy]]
        - **Skeletal Wall** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-N-L-SWE` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Nec·None·line (100)·120 feet·Up to 10 minutes` |
| Incantation | *Zyou’-Lomully* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Necromancy]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | line (100) |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Raises a wall of skeletons up to 100 feet long and 20 feet high that blocks movement. Legendary warriors need hundreds of blows to break through.

### Mechanism

The field binds and animates bone into an interlocked barrier that repairs itself under blows.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary (necromancy) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 987 |
| Source figures | other: legendary paladins need hundreds of strikes to break it |
| How it was derived or tested | None. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| skeleton animation | `3000 kg bone x 10 Pz/kg` | 30,000 |
| blows absorbed | `18000 HP x 0.20` | 3,600 |
| [upkeep] animation upkeep | `200 x 0.05 Pz/s x 600 s` | 6,000 |
| Pattern cost | `0.01 × Q10 × (1 + 0.25)` | 35,451 |

| Quantity | Value |
|---|---|
| Effect energy | 33,600 Pz |
| Upkeep energy | 6,000 Pz (10.0 Pz/s) |
| **Total draw** | **75,051 Pz** (112,576.5 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.0265 |
| Energy-equivalent tier T_E | 6.37 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** 200 skeletons of 15 kg, 300 blows of 60 injury absorbed, 10 minutes. Size chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Skeletal Wall (10-N-L-SWE) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | line (100) | 23 | `0000000101111` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Zyou’-Lomully** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 2→11 3→12 5→1 | 5 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6548c9`.

![[Skeletal Wall (10-N-L-SWE) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.969 | `#0017ff` (475 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.978 | `#1e00ff` (463 nm eq.) | source grid |
| Area | line (100) | 0.639 | 0.937 | `#00b5ff` (508 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.712 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.88. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·N·None`; the k4 to k6 lines (line (100), 120 feet, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·N·None` |
| Standard spectrometer detection range | 27.40 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 284,808 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1D 1F 1J` (Within, Death, Potential, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 12,508 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (2.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Necromancy]] |
| Affinity | [[Necromancy]] (N) |
| Function | [[Walls and Barriers]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10) · [[Epic Massacre (10-N-L-EM)|Epic Massacre]] (10) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Alternative World Reincarnation (8-N-L-AWR)|Alternative World Reincarnation]] (8) · [[Chain Contingency (10-V-L-CCA)|Chain Contingency]] (10) · [[Dimensional Banishment (10-A-L-DBM)|Dimensional Banishment]] (10).


---

## Tactical Assessment

Screens a retreat or blocks pursuit; slows even elite assault units for minutes.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
