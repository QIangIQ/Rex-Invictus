---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-9
  - spell/conjuration
  - source/wmw
aliases:
  - "9th Tier Spell: World Devour"
  - "World Devour"
  - "9-C-L-WDR"
  - "World Devour (World Devouring)"
registry_id: 9-C-L-WDR
attribute_code: "9·Con·None·None·Sight·Instantaneous"
incantation: "Xyetor"
tier: 9
school: Conjuration
affinity: C
grade: L
pz_total: 855433.4
pz_quantum: 1043335.3
t_e: 8.80
updated: 2026-11-28
---

**World Devour** (`9-C-L-WDR`) is a 9th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **855,433 Pz** against a slot quantum of 1.04 MPz Pz, which puts its energy-equivalent tier at T_E 8.80 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 9 Workings]]
      - [[Conjuration]]
        - **World Devour** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `9-C-L-WDR` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `9·Con·None·None·Sight·Instantaneous` |
| Incantation | *Xyetor* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 9th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | Sight |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

The hydra's nine heads merge into one maw holding a black hole that can swallow dimensions, semi-planes and small worlds, absorbing their bloodlines, emotions and laws.

### Mechanism

The field opens a black hole in the hydra's maw and draws in matter, energy and law.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 8 innate skill (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1164, 1182 |
| Source figures | range: worlds; other: limit: dimensions, semi-planes and small worlds |
| How it was derived or tested | Chip readout after rank 8 breakthrough. |
| Base working | [[Supermassive Black Hole (10-C-X-SBH)]] |
| Consistency pass (2026-11-28) | Set at a full Tier 9 quantum by order of magnitude, above half the Tier 9 reservoir. Capped there. Supermassive Black Hole is only a thematic link. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| horizon opening (order of magnitude) | `1 x Q9, x 0.81 (consistency pass)` | 845,000 |
| Pattern cost | `0.01 × Q9 × (1 + 0.00)` | 10,433 |

| Quantity | Value |
|---|---|
| Effect energy | 845,000 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **855,433 Pz** (1,283,150.0 kJ) |
| Slot quantum Q9 | 1.04 MPz Pz |
| Field gain (draw / quantum) | 0.82 |
| Energy-equivalent tier T_E | 8.80 |
| Handling points | 0.00 |
| Grade score | -0.10 → L |

**Handling flags:** none.

**Assumptions:** Reasoned order of magnitude only. Swallowed mass is absorbed by the user, so it is not counted as cost. Rank 8 innate, tier 9.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[World Devour (9-C-L-WDR) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 9 | 9 | `0000000010011` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Sight | 13 | `0000000011011` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Xyetor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 4→3 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 4→12 | 4 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#9f1e9d`.

![[World Devour (9-C-L-WDR) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 9 | 0.900 | 1.000 | `#b600ff` (430 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.741 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.667 | `#ff0028` (700 nm eq.) | source grid |
| Range | Sight | 0.765 | 0.991 | `#0007ff` (471 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 5.93. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `9·C·None`; the k4 to k6 lines (None, Sight, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `9·C·None` |
| Standard spectrometer detection range | 92.49 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 52,167 Pz (0.05 × Q9) |
| Counter drawn cold (all six layers) | 104,334 Pz (0.10 × Q9) |
| Unravel after completion | 104,334 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 142,572 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 9th Tier quantum of 1.04 MPz Pz (82.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 9th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 9 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Supermassive Black Hole (10-C-X-SBH)|Supermassive Black Hole]] (base) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9) · [[Space-time Shift (10-C-L-STS)|Space-time Shift]] (10) · [[Devil Aura (9-E-L-DA)|Devil Aura]] (9) · [[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT)|Nine-Headed Nightmare Hydra Transformation]] (9) · [[Fall of Seven Sins (10-E-L-FSSL)|Fall of Seven Sins]] (10) · [[Karsus' Avatar (10-T-M-KA)|Karsus' Avatar]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Activate Construct (7-T-L-ACT)|Activate Construct]] (7).


---

## Tactical Assessment

Ends a world or a fleet anchorage; the devoured material feeds the user.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 9 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
