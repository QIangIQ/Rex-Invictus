---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/necromancy
  - source/wmw
aliases:
  - "10th Tier Spell: Epic Massacre"
  - "Epic Massacre"
  - "10-N-L-EM"
registry_id: 10-N-L-EM
attribute_code: "10·Nec·None·None·Self·permanent (passive)"
incantation: "Zyouporboy"
tier: 10
school: Necromancy
affinity: N
grade: L
pz_total: 98360.8
pz_quantum: 2836079.4
t_e: 6.64
updated: 2026-11-28
---

**Epic Massacre** (`10-N-L-EM`) is a 10th Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **98,361 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 6.64 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Necromancy]]
        - **Epic Massacre** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-N-L-EM` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Nec·None·None·Self·permanent (passive)` |
| Incantation | *Zyouporboy* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Necromancy]] |
| Casting time | Passive |
| Range | Self |
| Area | single point or target |
| Duration | permanent (passive) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

The user gains divine force from massacres. Any god slain by the user's true body has its divine spirit destroyed.

### Mechanism

The field draws power from mass death and dissolves the divine spark of a slain god.

### Magus World record

| Field | Value |
|---|---|
| Source rank | divine ability (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1126 |
| Source figures | cast_time: passive |
| How it was derived or tested | Chip readout. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| divine spirit destruction | `1e4 Pz x (10 - 3) per god slain` | 70,000 |
| Pattern cost | `0.01 × Q10 × (1 + 0.00)` | 28,361 |

| Quantity | Value |
|---|---|
| Effect energy | 70,000 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **98,361 Pz** (147,541.2 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.0347 |
| Energy-equivalent tier T_E | 6.64 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Passive; energy given per god killed. Divine ability set at tier 10.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Epic Massacre (10-N-L-EM) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | permanent (passive) | 30 | `0000000111101` |

### Incantation

Spoken as **Zyouporboy** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 2→9 3→10 4→11 5→12 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#811be6`.

![[Epic Massacre (10-N-L-EM) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.969 | `#0017ff` (475 nm eq.) | source grid |
| Duration | permanent (passive) | 0.974 | 1.000 | `#ff00df` (408 nm eq.) | RI half-step |
| Range | Self | 0.706 | 0.958 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.99. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·N·None`; the k4 to k6 lines (None, Self, permanent (passive)) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·N·None` |
| Standard spectrometer detection range | 31.36 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 16,393 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (3.5% of it). |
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
| Function | [[Divination and Sensing]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Greater Disjunction (10-A-L-GD)|Greater Disjunction]] (10) · [[Warp Reality (10-T-L-WRR)|Warp Reality]] (10) · [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10) · [[Skeletal Wall (10-N-L-SWE)|Skeletal Wall]] (10) · [[Alternative World Reincarnation (8-N-L-AWR)|Alternative World Reincarnation]] (8) · [[Chain Contingency (10-V-L-CCA)|Chain Contingency]] (10) · [[Dimensional Banishment (10-A-L-DBM)|Dimensional Banishment]] (10).


---

## Tactical Assessment

Makes killing a god permanent and turns battles into fuel.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
