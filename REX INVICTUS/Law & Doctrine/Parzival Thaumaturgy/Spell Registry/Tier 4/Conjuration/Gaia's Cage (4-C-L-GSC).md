---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/conjuration
  - source/wmw
aliases:
  - "4th Tier Spell: Gaia's Cage"
  - "Gaia's Cage"
  - "4-C-L-GSC"
registry_id: 4-C-L-GSC
attribute_code: "4·Con·None·cube (10)·90 feet·1 minute"
incantation: "Ve’-Beylare"
tier: 4
school: Conjuration
affinity: C
grade: L
pz_total: 2352.6
pz_quantum: 7029.9
t_e: 2.91
updated: 2026-11-28
---

**Gaia's Cage** (`4-C-L-GSC`) is a 4th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2,353 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 2.91 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Conjuration]]
        - **Gaia's Cage** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-C-L-GSC` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Con·None·cube (10)·90 feet·1 minute` |
| Incantation | *Ve’-Beylare* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 90 feet |
| Area | cube (10) |
| Duration | 1 minute |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: a handful of yellow crystals |
| Ritual | no |
| Resistance check | agility; on success: negates |
| Practitioner lineages | Wizard, Druid |

### Effect

After a long chant the ground splits under one Large or smaller creature within range and a cage of radiant jade crystal falls over it. The target makes a Dexterity resistance check; on a failure it is trapped inside a 10-foot cage of crystal bars that it must break or dig out of.

### Mechanism

The field splits the soil, pulls crystalline material out of the earth and grows it into a lattice of bars that drops over the target. Once formed the cage is ordinary matter and needs no further draw.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (Fein) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 476 |
| Source figures | cast time: long chant; other: yellow crystals |
| How it was derived or tested | Observed only. |
| Base working | [[Forcecage (7-P-L-FRC)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Crystal cage drawn up from the ground (about 750 kg of bars and frame) | `3 Pz/kg * 750 kg` | 2,250 |
| Raising and dropping the cage | `750 kg * 9.81 * 3 m / 1500` | 14.7 |
| Pattern cost | `0.01 × Q4 × (1 + 0.25)` | 87.9 |

| Quantity | Value |
|---|---|
| Effect energy | 2,265 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2,353 Pz** (3,528.9 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.335 |
| Energy-equivalent tier T_E | 2.91 |
| Handling points | 0.25 |
| Grade score | -0.30 → L |

**Handling flags:** save or suck.

**Assumptions:** Cage size, mass and range are chosen. The text gives a long chant and yellow crystals as components; the long chant is treated as part of a single combat action since it was cast mid-fight.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Gaia's Cage (4-C-L-GSC) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | cube (10) | 5 | `0000000001011` |
| k5 Range | 90 feet | 11 | `0000000010111` |
| k6 Duration | 1 minute | 1 | `0000000000011` |

### Incantation

Spoken as **Ve’-Beylare** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tive’-Beylare* · T6: *Rive’-Beylare* · T7: *Mive’-Beylare* · T8: *Nive’-Beylare* · T9: *Xyive’-Beylare*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 3→12 | 3 |
| k5 Range | 0→8 1→9 2→10 4→12 | 4 |
| k6 Duration | 0→7 1→8 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#97a132`.

![[Gaia's Cage (4-C-L-GSC) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.963 | `#ff8300` (662 nm eq.) | source grid |
| Duration | 1 minute | 0.105 | 0.957 | `#ff6300` (668 nm eq.) | source grid |
| Area | cube (10) | 0.139 | 0.966 | `#ff9300` (658 nm eq.) | source grid |
| Range | 90 feet | 0.647 | 0.970 | `#00aaff` (506 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.37. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·C·None`; the k4 to k6 lines (cube (10), 90 feet, 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·C·None` |
| Standard spectrometer detection range | 4.85 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 392 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (33.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Walls and Barriers]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Forcecage (7-P-L-FRC)|Forcecage]] (base) · [[Stormwall (4-V-L-STRM)|Stormwall]] (4) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5) · [[Greater Entanglement (4-C-M-GE)|Greater Entanglement]] (4) · [[Hocada Beast (4-C-L-HB)|Hocada Beast]] (4) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4) · [[Shadow Servant (4-C-L-SSW)|Shadow Servant]] (4) · [[Distorted Labyrinth (5-C-M-DLS)|Distorted Labyrinth]] (5).


---

## Tactical Assessment

A capture tool for armoured troops and small vehicles that leaves the target alive for interrogation. Against UOE heavies or demigods it buys seconds at best.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
