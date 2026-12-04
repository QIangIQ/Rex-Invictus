---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/necromancy
  - source/wmw
aliases:
  - "10th Tier Spell: Death's Decree"
  - "Death's Decree"
  - "10-N-L-DSD"
registry_id: 10-N-L-DSD
attribute_code: "10·Nec·None·None·Sight·Instantaneous"
incantation: "Zyoutor"
tier: 10
school: Necromancy
affinity: N
grade: L
pz_total: 105481.0
pz_quantum: 2836079.4
t_e: 6.71
updated: 2026-11-28
---

**Death's Decree** (`10-N-L-DSD`) is a 10th Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **105,481 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 6.71 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Necromancy]]
        - **Death's Decree** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-N-L-DSD` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Nec·None·None·Sight·Instantaneous` |
| Incantation | *Zyoutor* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Necromancy]] |
| Casting time | 1 action |
| Range | Sight |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

Any creature the user wills dies. Beings without divinity die at once and their souls are destroyed; demigods have an even chance to die; stronger gods are only stalled.

### Mechanism

The field imposes the law of death on one target and erases its soul.

### Magus World record

| Field | Value |
|---|---|
| Source rank | divine ability (death plus massacre domains) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1157, 1165, 1166 |
| Source figures | cast_time: instant; cost: divine force; duration: instant; success_rate: 100% on beings without divinity; demigods 50%; weaker on higher gods; other: grows with the user |
| How it was derived or tested | Derived immediately by chip soul simulation once death law reached 50%. |
| Base working | [[Power Word Kill (9-E-L-PWK)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| soul dissolution | `1e4 Pz x (10 - 3)` | 70,000 |
| lethal injury | `300 HP x 0.20 x F 0.5` | 30.0 |
| Pattern cost | `0.01 × Q10 × (1 + 0.25)` | 35,451 |

| Quantity | Value |
|---|---|
| Effect energy | 70,030 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **105,481 Pz** (158,221.5 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.0372 |
| Energy-equivalent tier T_E | 6.71 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** save or suck.

**Assumptions:** Target taken as 300 injury. Divine ability set at tier 10. The divine-rank scaling replaces a resistance check.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Death's Decree (10-N-L-DSD) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Sight | 13 | `0000000011011` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Zyoutor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 4→12 | 4 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#7308c8`.

![[Death's Decree (10-N-L-DSD) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.969 | `#0017ff` (475 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Range | Sight | 0.765 | 0.973 | `#0007ff` (471 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 5.02. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·N·None`; the k4 to k6 lines (None, Sight, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·N·None` |
| Standard spectrometer detection range | 32.48 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1D 1F 1J` (Within, Death, Potential, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 17,580 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (3.7% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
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
| Function | [[Necromantic and Soul Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Power Word Kill (9-E-L-PWK)|Power Word Kill]] (base) · [[Alternative World Reincarnation (8-N-L-AWR)|Alternative World Reincarnation]] (8) · [[Warp Reality (10-T-L-WRR)|Warp Reality]] (10) · [[Epic Massacre (10-N-L-EM)|Epic Massacre]] (10) · [[Skeletal Wall (10-N-L-SWE)|Skeletal Wall]] (10) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Chain Contingency (10-V-L-CCA)|Chain Contingency]] (10) · [[Dimensional Banishment (10-A-L-DBM)|Dimensional Banishment]] (10) · [[Dimensional Imprisonment (10-A-L-DI)|Dimensional Imprisonment]] (10).


---

## Tactical Assessment

Instant decapitation of enemy command; effect falls off sharply against higher gods.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
