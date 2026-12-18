---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Flying Palm"
  - "Flying Palm"
  - "5-P-L-FPY"
registry_id: 5-P-L-FPY
attribute_code: "5·Evo·Force·cube (20)·120 feet·Instantaneous"
incantation: "Tuton-Bomul"
tier: 5
school: Evocation
affinity: P
grade: L
pz_total: 2064.1
pz_quantum: 19109.4
t_e: 2.77
updated: 2026-11-28
---

**Flying Palm** (`5-P-L-FPY`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2,064 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 2.77 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Flying Palm** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-P-L-FPY` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Force·cube (20)·120 feet·Instantaneous` |
| Incantation | *Tuton-Bomul* |
| Affinity | P (Pure field construct) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | cube (20) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 4d8 force (mean 18) |
| Injury by tier | T5: 4d8 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Dreamforce fog is drawn into a giant palm that slams a 20-foot cube for 4d8 force injury, then sweeps survivors away (Dexterity resistance check halves). It can harm dream creatures.

### Mechanism

The field gathers ambient dreamforce into a solid hand shape that presses down and then sweeps sideways.

### Magus World record

| Field | Value |
|---|---|
| Source rank | arcane dreamforce spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 947 |
| Source figures | cast_time: instant; cost: arcane energy; duration: instant |
| How it was derived or tested | Chip-converted Dreamscape model. |
| Base working | [[Arcane Hand (5-P-L-AH)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| palm strike | `18 HP x 0.40 x 4 pi (0.62 x 6.096 m)^2 / 0.7` | 1,846 |
| sweep | `0.5 x 10 x 80 kg x (10 m/s)^2 / 1500` | 26.7 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 1,873 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2,064 Pz** (3,096.2 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.108 |
| Energy-equivalent tier T_E | 2.77 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Damage 4d8 force from Arcane Hand; 10 swatted creatures of 80 kg at 10 m/s. Level 5 chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Flying Palm (5-P-L-FPY) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | cube (20) | 9 | `0000000010011` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Tuton-Bomul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Rituton-Bomul* · T7: *Mituton-Bomul* · T8: *Nituton-Bomul* · T9: *Xyituton-Bomul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 1→10 4→0 | 3 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#7dcf36`.

![[Flying Palm (5-P-L-FPY) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.990 | `#3bff00` (593 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Area | cube (20) | 0.250 | 0.969 | `#cdff00` (625 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.949 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.31. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Force`; the k4 to k6 lines (cube (20), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Force` |
| Standard spectrometer detection range | 4.54 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 2f 1G 3j` (Beyond, Heat, 2x Energy, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 344 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (10.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Pure]] (P) |
| Function | [[Movement and Flight]], [[Area Destruction]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Arcane Hand (5-P-L-AH)|Arcane Hand]] (base) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Void Devourer (5-P-L-VDI)|Void Devourer]] (5) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5) · [[Dragon's Breath (5-V-L-DSBG)|Dragon's Breath]] (5) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5).


---

## Tactical Assessment

Crowd control against swarms in dream or psychic terrain where ordinary force has no effect.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
