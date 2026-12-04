---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-9
  - spell/transmutation
  - source/wmw
aliases:
  - "9th Tier Spell: Nine-Headed Nightmare Hydra Transformation"
  - "Nine-Headed Nightmare Hydra Transformation"
  - "9-T-L-NHNHT"
registry_id: 9-T-L-NHNHT
attribute_code: "9·Tra·None·None·Self·1 hour"
incantation: "Xyiepora"
tier: 9
school: Transmutation
affinity: T
grade: L
pz_total: 324987.5
pz_quantum: 1043335.3
t_e: 7.83
updated: 2026-11-28
---

**Nine-Headed Nightmare Hydra Transformation** (`9-T-L-NHNHT`) is a 9th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **324,987 Pz** against a slot quantum of 1.04 MPz Pz, which puts its energy-equivalent tier at T_E 7.83 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 9 Workings]]
      - [[Transmutation]]
        - **Nine-Headed Nightmare Hydra Transformation** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `9-T-L-NHNHT` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `9·Tra·None·None·Self·1 hour` |
| Incantation | *Xyiepora* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 9th Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | 1 hour |
| Components | spoken (incantation) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

The user becomes the nine-headed Nightmare Hydra with nine pairs of wings, able to fly across planes faster than gods can react.

### Mechanism

The field builds the full hydra body from original sin and carries it through plane boundaries.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 8 innate spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1182 |
| Source figures | range: self; other: nine pairs of wings |
| How it was derived or tested | None. |
| Base working | [[Shapechange (9-T-L-SHP)]] |
| Consistency pass (2026-11-28) | A 5 MPz plane-crossing term came from the distance formula, far above Plane Shift (73,765 Pz). Brought to one band step above Shapechange. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| body growth | `50000 kg x 10 Pz/kg, x 0.0569 (consistency pass)` | 28,474 |
| plane crossing | `0.01 x 50000 kg x 15 x 1e6 m / 1500, x 0.0569 (consistency pass)` | 284,739 |
| [upkeep] hover | `0.02 x 50000 kg x 9.81 x 3600 s / 1500, x 0.0569 (consistency pass)` | 1,341 |
| Pattern cost | `0.01 × Q9 × (1 + 0.00)` | 10,433 |

| Quantity | Value |
|---|---|
| Effect energy | 313,213 Pz |
| Upkeep energy | 1,341 Pz (0.372 Pz/s) |
| **Total draw** | **324,987 Pz** (487,481.2 kJ) |
| Slot quantum Q9 | 1.04 MPz Pz |
| Field gain (draw / quantum) | 0.311 |
| Energy-equivalent tier T_E | 7.83 |
| Handling points | 0.00 |
| Grade score | -0.58 → L |

**Handling flags:** none.

**Assumptions:** Hydra mass 50 t, one plane crossing, 1 hour. The total exceeds the tier 9 quantum, so original sin and the divine kingdom must supply the rest. Rank 8 innate, tier 9.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 9 | 9 | `0000000010011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 1 hour | 0 | `0000000000001` |

### Incantation

Spoken as **Xyiepora** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 4→3 | 3 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 | 1 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8a1cce`.

![[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 9 | 0.900 | 1.000 | `#b600ff` (430 nm eq.) | source grid |
| School | Transmutation | 0.875 | 1.000 | `#9600ff` (438 nm eq.) | source grid |
| Duration | 1 hour | 0.053 | 0.698 | `#ff1c00` (684 nm eq.) | source grid |
| Range | Self | 0.706 | 0.981 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 5.51. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `9·T·None`; the k4 to k6 lines (None, Self, 1 hour) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `9·T·None` |
| Standard spectrometer detection range | 57.01 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 52,167 Pz (0.05 × Q9) |
| Counter drawn cold (all six layers) | 104,334 Pz (0.10 × Q9) |
| Unravel after completion | 104,602 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 54,165 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 9th Tier quantum of 1.04 MPz Pz (31.1% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 9th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 9 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Shapechange (9-T-L-SHP)|Shapechange]] (base) · [[Karsus' Avatar (10-T-M-KA)|Karsus' Avatar]] (10) · [[Activate Construct (7-T-L-ACT)|Activate Construct]] (7) · [[Devil Aura (9-E-L-DA)|Devil Aura]] (9) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9) · [[World Devour (9-C-L-WDR)|World Devour]] (9) · [[Fall of Seven Sins (10-E-L-FSSL)|Fall of Seven Sins]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Space-time Shift (10-C-L-STS)|Space-time Shift]] (10).


---

## Tactical Assessment

A strategic-speed transport and combat form; moves across planes before defenders respond.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 9 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
