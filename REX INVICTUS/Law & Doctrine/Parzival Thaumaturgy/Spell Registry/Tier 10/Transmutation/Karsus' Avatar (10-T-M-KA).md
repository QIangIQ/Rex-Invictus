---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/transmutation
  - source/wmw
aliases:
  - "10th Tier Spell: Karsus' Avatar"
  - "Karsus' Avatar"
  - "10-T-M-KA"
  - "Karsus' Avatar (Calsas' Avatar)"
registry_id: 10-T-M-KA
attribute_code: "10·Tra·None·None·Self·Until dispelled"
incantation: "Zyieporis"
tier: 10
school: Transmutation
affinity: T
grade: M
pz_total: 2962801.0
pz_quantum: 2836079.4
t_e: 10.04
updated: 2026-11-28
---

**Karsus' Avatar** (`10-T-M-KA`) is a 10th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2.96 MPz Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 10.04 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Transmutation]]
        - **Karsus' Avatar** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-T-M-KA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Tra·None·None·Self·Until dispelled` |
| Incantation | *Zyieporis* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | Until dispelled |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster takes the place of the Weave's goddess and seizes control of the Weave; the spell's might rises with the caster's understanding of it. It needs a Great Arcanist with full analysis of the Weave's seventh level.

### Mechanism

The field overwrites the control layer of a world-scale magic network and routes its authority to the caster.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 12 arcane spell; about rank 8 Magus spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 976, 988, 1079, 1107, 1114, 1161, 1162 |
| Source figures | range: the whole Weave; other: requires Great Arcanist and 100% analysis of level 7 Weave; power scales with Weave analysis |
| How it was derived or tested | Decoded to 100% by chip, live tested on the Shadow Weave after 100% analysis (revealing a hidden backlash trap), revised over 677h 23min, then cast at arcanist rank 35. |
| Base working | [[Weave Warp (9-T-L-WWA)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| seizure of the Weave (order of magnitude) | `1 x Q10` | 2.84 MPz |
| caster re-anchored as a higher god | `1e4 Pz x (10 - 3)` | 70,000 |
| Pattern cost | `0.01 × Q10 × (1 + 1.00)` | 56,722 |

| Quantity | Value |
|---|---|
| Effect energy | 2.91 MPz Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2.96 MPz Pz** (4,444,201.4 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 1.04 |
| Energy-equivalent tier T_E | 10.04 |
| Handling points | 1.00 |
| Grade score | 1.02 → M |

**Handling flags:** fragile.

**Assumptions:** Reasoned order of magnitude only. As cast in the source it struck like a rank 8 Magus spell. Rank 12 read as tier 10. The hidden backlash trap makes it fragile.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Karsus' Avatar (10-T-M-KA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Until dispelled | 11 | `0000000010111` |

### Incantation

Spoken as **Zyieporis** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 2→9 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6852ec`.

![[Karsus' Avatar (10-T-M-KA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.992 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Until dispelled | 0.579 | 0.915 | `#00fff7` (526 nm eq.) | source grid |
| Range | Self | 0.706 | 0.958 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 6.47. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·T·None`; the k4 to k6 lines (None, Self, Until dispelled) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·T·None` |
| Standard spectrometer detection range | 172.13 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 493,800 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (104.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Endures independently once set, which places it under the decay clause of ULMTU-XIII. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIII]] | Lex Impermanentiae | Long-lived patterns drift toward reversion unless refreshed from a source that satisfies ULMTU-I. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Weave Warp (9-T-L-WWA)|Weave Warp]] (base) · [[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT)|Nine-Headed Nightmare Hydra Transformation]] (9) · [[Fall of Seven Sins (10-E-L-FSSL)|Fall of Seven Sins]] (10) · [[Legendary Absorption (10-A-L-LAE)|Legendary Absorption]] (10) · [[Space-time Shift (10-C-L-STS)|Space-time Shift]] (10) · [[Activate Construct (7-T-L-ACT)|Activate Construct]] (7) · [[Devil Aura (9-E-L-DA)|Devil Aura]] (9) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9) · [[World Devour (9-C-L-WDR)|World Devour]] (9).


---

## Tactical Assessment

Strategic: whoever holds the network can deny magic to every opponent on the plane.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
