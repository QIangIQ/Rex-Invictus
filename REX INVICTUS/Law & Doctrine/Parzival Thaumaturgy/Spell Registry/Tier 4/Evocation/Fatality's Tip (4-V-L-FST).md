---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Fatality's Tip"
  - "Fatality's Tip"
  - "4-V-L-FST"
registry_id: 4-V-L-FST
attribute_code: "4·Evo·Fire·None·120 feet·Instantaneous"
incantation: "Vuire-’mul"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 415.3
pz_quantum: 7029.9
t_e: 1.17
updated: 2026-11-28
---

**Fatality's Tip** (`4-V-L-FST`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **415 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 1.17 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Fatality's Tip** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-FST` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Fire·None·120 feet·Instantaneous` |
| Incantation | *Vuire-’mul* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 12d10 fire (mean 66) |
| Injury by tier | T4: 12d10 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Sorcerer, Warlock |

### Effect

The caster gathers darkness and fire into a single black point and flicks it at one creature or object within range as a ranged attack. On a hit the target takes 12d10 fire damage, the wound keeps corroding and burning, and the point bores through barriers and wards of lower power.

### Mechanism

The field strips ambient darkness and fire particles from the surrounding region and compresses the whole yield into a finger-sized point, so nearly all of the energy arrives on one spot instead of spreading over an area. Corrosion and burning continue in the wound after impact.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (custom) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 447, 448, 450, 451, 475, 486, 487, 489 |
| Source figures | degrees: 330-360; other: side effects corrosion and burns; single point, no area |
| How it was derived or tested | Fully derived by the chip: 42,912 simulation runs, 0 errors; practised in simulation then live-tested on Toram. |
| Base working | [[Disintegrate (6-P-L-DSN)]] |
| Consistency pass (2026-11-28) | Kept at the measured 330 to 360 degrees from 42,912 simulation runs. It is a single point; Disintegrate is a loose base two tiers up. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Concentrated darkness-fire point, stated power 345 degrees (330 to 360 degrees, 1 degree = 1 Pz) | `345 degrees * 1 Pz/degree` | 345 |
| Pattern cost | `0.01 × Q4 × (1 + 0.00)` | 70.3 |

| Quantity | Value |
|---|---|
| Effect energy | 345 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **415 Pz** (622.9 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0591 |
| Energy-equivalent tier T_E | 1.17 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Energy taken from the stated 330 to 360 degree band (midpoint 345). Range, casting time and the 12d10 dice line are chosen; the text gives only the power and that it is a single point with no area.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Fatality's Tip (4-V-L-FST) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vuire-’mul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivuire-’mul* · T6: *Rivuire-’mul* · T7: *Mivuire-’mul* · T8: *Nivuire-’mul* · T9: *Xyivuire-’mul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#82c423`.

![[Fatality's Tip (4-V-L-FST) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.993 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.975 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.62. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Fire`; the k4 to k6 lines (None, 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Fire` |
| Standard spectrometer detection range | 2.04 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 69.2 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (5.9% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Disintegrate (6-P-L-DSN)|Disintegrate]] (base) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Ring of Fire Resistance (3-A-L-RFRG)|Ring of Fire Resistance]] (3) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Derkoff Spirit Enticing Spell (2-E-M-DSES)|Derkoff Spirit Enticing Spell]] (2) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Void Blade (4-P-L-VB)|Void Blade]] (4) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5).


---

## Tactical Assessment

A barrier-breaker for single high-value targets: one shot punches through rated forcefields, vehicle armour or a defended command post wall that would shrug off area fire. Against demigods and UOE heavies it is a precision kill tool that trades area for penetration.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
