---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/transmutation
  - source/wmw
aliases:
  - "10th Tier Spell: War God's Possession"
  - "War God's Possession"
  - "10-T-M-WGSP"
  - "War God's Possession / God's Descent"
registry_id: 10-T-M-WGSP
attribute_code: "10·Tra·Lightning·sphere (10)·Self·Up to 1 minute"
incantation: "Zyienin-Seporse"
tier: 10
school: Transmutation
affinity: T
grade: M
pz_total: 9651762.8
pz_quantum: 2836079.4
t_e: 11.22
updated: 2026-11-28
---

**War God's Possession** (`10-T-M-WGSP`) is a 10th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **9.65 MPz Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 11.22 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Transmutation]]
        - **War God's Possession** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-T-M-WGSP` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Tra·Lightning·sphere (10)·Self·Up to 1 minute` |
| Incantation | *Zyienin-Seporse* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | Self |
| Area | sphere (10) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 10d6 lightning (mean 35) |
| Injury by tier | T10: 10d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Cleric |

### Effect

The caster grows into a giant over 50 metres tall and gains the Thunder God's Hammer, which grows with him and calls lightning on each blow. Other gear does not grow and is destroyed.

### Mechanism

Divine force builds a vast living frame around the caster and arms it with a hammer that discharges lightning where it strikes.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary divine spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 918, 1188 |
| Source figures | cast_time: seconds; range: self; other: only the Thunder God's Hammer scales with the caster |
| How it was derived or tested | None. |
| Base working | [[Enlarge-Reduce (2-T-M-ERL)]] |
| Consistency pass (2026-11-28) | Kept: the body-growth cost is paid by the descending god; the caster pays only the hammer upkeep. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| body growth | `120 kg x (20^3 - 1) x 10 Pz/kg` | 9.60 MPz |
| [upkeep] hammer lightning | `10 rounds x 35 HP x 0.30 x 4 pi (3.048 m)^2 / 0.7` | 17,512 |
| Pattern cost | `0.01 × Q10 × (1 + 0.25)` | 35,451 |

| Quantity | Value |
|---|---|
| Effect energy | 9.60 MPz Pz |
| Upkeep energy | 17,512 Pz (292 Pz/s) |
| **Total draw** | **9.65 MPz Pz** (14,477,644.2 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 3.4 |
| Energy-equivalent tier T_E | 11.22 |
| Handling points | 0.25 |
| Grade score | 0.86 → M |

**Handling flags:** concentration.

**Assumptions:** Height 50 m on a 2.5 m orc gives a linear scale of 20. Body cost far exceeds the tier 10 quantum, so the god must supply it. Lightning taken as one 10d6 strike per round in a 10-foot radius.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[War God's Possession (10-T-M-WGSP) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | Lightning | 5 | `0000000001011` |
| k4 Area | sphere (10) | 27 | `0000000110111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Zyienin-Seporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 3→0 | 3 |
| k4 Area | 0→9 1→10 2→11 4→0 5→1 | 5 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#464bd3`.

![[War God's Possession (10-T-M-WGSP) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| Damage | Lightning | 0.429 | 0.849 | `#00ff25` (571 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.992 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.951 | `#0074ff` (495 nm eq.) | source grid |
| Area | sphere (10) | 0.750 | 0.969 | `#0017ff` (475 nm eq.) | source grid |
| Range | Self | 0.706 | 0.958 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 6.98. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·T·Lightning`; the k4 to k6 lines (sphere (10), Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·T·Lightning` |
| Standard spectrometer detection range | 310.67 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 287,110 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Heat, Light, Movement and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 1d 2h 2j` (2x Heat, Light, Life, 2x Flexibility, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1.61 MPz Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 3.40 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 10th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Area Destruction]] |
| Element | [[Lightning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Enlarge-Reduce (2-T-M-ERL)|Enlarge-Reduce]] (base) · [[Ice Age (10-V-L-IA)|Ice Age]] (10) · [[Legendary Detonation (10-P-L-LD)|Legendary Detonation]] (10) · [[Meteor Explosion (10-V-L-MET)|Meteor Explosion]] (10) · [[Skyfire Rain (10-V-L-SRY)|Skyfire Rain]] (10) · [[Tornado (10-V-M-TRN)|Tornado]] (10) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10).


---

## Tactical Assessment

A single soldier becomes a walking siege engine able to wreck fortifications and armour; very large, very easy to target.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
