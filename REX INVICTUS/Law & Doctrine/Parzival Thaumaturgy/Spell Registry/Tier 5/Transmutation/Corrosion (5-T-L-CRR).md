---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/transmutation
  - source/wmw
aliases:
  - "5th Tier Spell: Corrosion"
  - "Corrosion"
  - "5-T-L-CRR"
  - "Corrosion (Byron chant)"
registry_id: 5-T-L-CRR
attribute_code: "5·Tra·Acid·cube (30)·120 feet·Instantaneous"
incantation: "Tiecid-Bormul"
tier: 5
school: Transmutation
affinity: T
grade: L
pz_total: 6682.2
pz_quantum: 19109.4
t_e: 3.95
updated: 2026-11-28
---

**Corrosion** (`5-T-L-CRR`) is a 5th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **6,682 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 3.95 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Transmutation]]
        - **Corrosion** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-T-L-CRR` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Tra·Acid·cube (30)·120 feet·Instantaneous` |
| Incantation | *Tiecid-Bormul* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | cube (30) |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 10d8 acid (mean 45) |
| Injury by tier | T5: 10d8 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Wizard, Warlock |

### Effect

An ancient Byron runic chant spreads black pores over a target creature, construct or energy body within a 30-foot cube. The target makes a Constitution resistance check, taking 10d8 acid damage on a failure or half on a success; constructs of shaped water or elemental matter fall apart on a failure.

### Mechanism

The chant seeds countless small dissolution points through the target at once, so it turns porous within a second and loses structural strength.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 (Leylin) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 524 |
| Source figures | other: ancient Byron runic chant |
| How it was derived or tested | Observed only. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Corrosion over a 30 ft cube | `45 HP * 0.25 Pz/HP * (4*pi*(0.62*9.144 m)^2 = 403.9 m^2) / 0.7 m^2` | 6,491 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 6,491 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **6,682 Pz** (10,023.3 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.35 |
| Energy-equivalent tier T_E | 3.95 |
| Handling points | 0.00 |
| Grade score | -0.53 → L |

**Handling flags:** none.

**Assumptions:** Area, dice and the construct clause are chosen; the text shows a giant water arm turned to a honeycomb within a second.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Corrosion (5-T-L-CRR) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | Acid | 0 | `0000000000001` |
| k4 Area | cube (30) | 12 | `0000000011001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Tiecid-Bormul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritiecid-Bormul* · T7: *Mitiecid-Bormul* · T8: *Nitiecid-Bormul* · T9: *Xyitiecid-Bormul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 | 1 |
| k4 Area | 0→9 3→12 4→0 | 3 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#a48448`.

![[Corrosion (5-T-L-CRR) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Acid | 0.071 | 0.912 | `#ff3700` (679 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.932 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Area | cube (30) | 0.333 | 0.986 | `#5bff00` (600 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.949 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.82. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·T·Acid`; the k4 to k6 lines (cube (30), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·T·Acid` |
| Standard spectrometer detection range | 8.17 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Death, 2x Diminutive and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1b 2E 2h 1j` (Heat, 2x Diminutive, 2x Flexibility, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,114 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (35.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Area Destruction]] |
| Element | [[Acid Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Dragon's Breath (5-V-L-DSBG)|Dragon's Breath]] (5) · [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3) · [[Kemoyin Serpent Transformation (5-T-M-KST)|Kemoyin Serpent Transformation]] (5) · [[Rain of Corrosion (3-C-M-RCI)|Rain of Corrosion]] (3) · [[Whirlpool of Death (3-C-M-WD)|Whirlpool of Death]] (3) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5).


---

## Tactical Assessment

A counter to large elemental constructs and summoned bodies, and to armour plating, since it hollows a structure out in one pass.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
