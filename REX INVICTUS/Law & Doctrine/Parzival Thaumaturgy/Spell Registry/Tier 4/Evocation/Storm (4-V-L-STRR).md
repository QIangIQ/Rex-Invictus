---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Storm"
  - "Storm"
  - "4-V-L-STRR"
  - "Storm (Tanasha)"
registry_id: 4-V-L-STRR
attribute_code: "4·Evo·Bludgeoning·cylinder (30)·Self·Up to 1 minute"
incantation: "Vudeg-Xoaporse"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 9587.9
pz_quantum: 7029.9
t_e: 4.31
updated: 2026-11-28
---

**Storm** (`4-V-L-STRR`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **9,588 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 4.31 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Storm** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-STRR` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Bludgeoning·cylinder (30)·Self·Up to 1 minute` |
| Incantation | *Vudeg-Xoaporse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | cylinder (30) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 4d8 bludgeoning (mean 18) |
| Injury by tier | T4: 4d8 |
| Resistance check | strength; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A giant tornado rises behind the caster and churns everything in a 30-foot radius, 60 feet high. The caster's eyes turn silver and block petrifying rays; creatures in the storm make a Strength save each round for half.

### Mechanism

The field drives a rotating air column and keeps re-energising it; a separate eye ward reflects petrifying beams.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 Crystal Phase (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 431 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. |
| Consistency pass (2026-11-28) | The model charged 52,000 Pz, 2.7 times a rank 3 Magus's reservoir. Capped at half the Tier 4 reservoir. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Spinning up 5,760 kg of air | `0.5 x 5760 kg x (30 m/s)^2 / 1500, x 0.183 (consistency pass)` | 316 |
| Bludgeoning damage over 30 ft radius, 60 ft high | `18 HP x 0.46 Pz/HP x 1313.4 m^2 / 0.7 m^2 x 3 triggers, x 0.183 (consistency pass)` | 8,516 |
| Silver gaze blocking petrification | `about 200 degrees, x 0.183 (consistency pass)` | 36.5 |
| [upkeep] sustaining the vortex against drag | `57.6 Pz/s x 60 s, x 0.183 (consistency pass)` | 631 |
| Pattern cost | `0.01 × Q4 × (1 + 0.25)` | 87.9 |

| Quantity | Value |
|---|---|
| Effect energy | 8,869 Pz |
| Upkeep energy | 631 Pz (10.5 Pz/s) |
| **Total draw** | **9,588 Pz** (14,381.8 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 1.36 |
| Energy-equivalent tier T_E | 4.31 |
| Handling points | 0.25 |
| Grade score | 0.41 → L |

**Handling flags:** concentration.

**Assumptions:** Dimensions, wind speed 30 m/s and dice chosen; the 200-degree gaze block matches the rank 2 apex rating of the petrifying gaze it stopped (ch 431).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Storm (4-V-L-STRR) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Bludgeoning | 1 | `0000000000011` |
| k4 Area | cylinder (30) | 37 | `0000001001011` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Vudeg-Xoaporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivudeg-Xoaporse* · T6: *Rivudeg-Xoaporse* · T7: *Mivudeg-Xoaporse* · T8: *Nivudeg-Xoaporse* · T9: *Xyivudeg-Xoaporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 | 2 |
| k4 Area | 0→9 1→10 3→12 6→2 | 4 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#2abc84`.

![[Storm (4-V-L-STRR) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Bludgeoning | 0.143 | 0.967 | `#ff9900` (657 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.960 | `#0074ff` (495 nm eq.) | source grid |
| Area | cylinder (30) | 0.514 | 0.994 | `#00ff9b` (546 nm eq.) | RI half-step |
| Range | Self | 0.706 | 0.954 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.98. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Bludgeoning`; the k4 to k6 lines (cylinder (30), Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Bludgeoning` |
| Standard spectrometer detection range | 9.79 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 829 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Within, Rigidity, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1b 2f 1H 3j` (Within, Heat, 2x Energy, Rigidity, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,598 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.36 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 4th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Bludgeoning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Kemoyin Serpent Transformation (5-T-M-KST)|Kemoyin Serpent Transformation]] (5) · [[Shadow Domain (3-C-M-SDA)|Shadow Domain]] (3) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Iceberg Torrent (4-V-L-ITE)|Iceberg Torrent]] (4) · [[Icy Blades (4-V-L-IB)|Icy Blades]] (4) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4).


---

## Tactical Assessment

Breaks up cages, formations and drone swarms near the caster.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
