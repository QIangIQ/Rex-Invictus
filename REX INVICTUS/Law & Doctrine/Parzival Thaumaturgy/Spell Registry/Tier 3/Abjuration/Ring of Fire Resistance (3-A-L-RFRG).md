---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/abjuration
  - source/wmw
aliases:
  - "3rd Tier Spell: Ring of Fire Resistance"
  - "Ring of Fire Resistance"
  - "3-A-L-RFRG"
registry_id: 3-A-L-RFRG
attribute_code: "3·Abj·Fire·None·Self·10 minutes"
incantation: "Laire-’pors"
tier: 3
school: Abjuration
affinity: A
grade: L
pz_total: 118.6
pz_quantum: 2586.2
t_e: -0.08
updated: 2026-11-28
---

**Ring of Fire Resistance** (`3-A-L-RFRG`) is a 3rd Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **119 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E -0.08 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Abjuration]]
        - **Ring of Fire Resistance** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-A-L-RFRG` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Abj·Fire·None·Self·10 minutes` |
| Incantation | *Laire-’pors* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Abjuration]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | single point or target |
| Duration | 10 minutes |
| Components | somatic (glyph kata) |
| Ritual | no |
| Injury | 2d8 fire (mean 9) |
| Injury by tier | T3: 2d8 |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

Fire pours out of the caster into silver-edged rings of flame around them, shielding them from fire and burning creatures that strike them in melee.

### Mechanism

Rings of flame bound by spiritual force soak incoming heat and lash out at attackers.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 innate (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 395 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. |
| Base working | [[Fire Shield (4-V-L-FSR)]] |
| Consistency pass (2026-11-28) | The chosen 500 W ring upkeep made it 2.6 times Fire Shield, which sits a tier higher. Brought level with Fire Shield. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Fire damage, 3 retaliations | `9 HP x 0.7 Pz/HP x F 0.5 x 3, x 0.43 (consistency pass)` | 4.1 |
| Fire absorbed | `30 injury x 0.20 Pz, x 0.43 (consistency pass)` | 2.6 |
| [upkeep] keeping the rings lit (about 500 W) | `0.3333 Pz/s x 600 s, x 0.43 (consistency pass)` | 86.1 |
| Pattern cost | `0.01 × Q3 × (1 + 0.00)` | 25.9 |

| Quantity | Value |
|---|---|
| Effect energy | 6.6 Pz |
| Upkeep energy | 86.1 Pz (0.143 Pz/s) |
| **Total draw** | **119 Pz** (177.8 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.0458 |
| Energy-equivalent tier T_E | -0.08 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Duration, flame power and absorption chosen; observed once (ch 395).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Ring of Fire Resistance (3-A-L-RFRG) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 10 minutes | 4 | `0000000001001` |

### Incantation

Spoken as **Laire-’pors** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilaire-’pors* · T5: *Tilaire-’pors* · T6: *Rilaire-’pors* · T7: *Milaire-’pors* · T8: *Nilaire-’pors* · T9: *Xyilaire-’pors*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 3→10 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#95ad38`.

![[Ring of Fire Resistance (3-A-L-RFRG) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Fire | 0.286 | 1.000 | `#9cff00` (614 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.956 | `#ff0028` (700 nm eq.) | source grid |
| Duration | 10 minutes | 0.263 | 0.999 | `#bdff00` (621 nm eq.) | source grid |
| Range | Self | 0.706 | 0.921 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.07. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·A·Fire`; the k4 to k6 lines (None, Self, 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·A·Fire` |
| Standard spectrometer detection range | 1.09 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 276 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1b 1c 1f 1H 1i` (Within, Heat, Light, Energy, Rigidity, Hope).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 19.8 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (4.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Wards and Shields]], [[Precision Strikes]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fire Shield (4-V-L-FSR)|Fire Shield]] (base) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Derkoff Spirit Enticing Spell (2-E-M-DSES)|Derkoff Spirit Enticing Spell]] (2) · [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Scale Shield (4-A-L-SSL)|Scale Shield]] (4) · [[Thunderstorm Shield (4-A-L-TSN)|Thunderstorm Shield]] (4).


---

## Tactical Assessment

A defence for fire Magi; a strong enough spiritual force attack snuffs it out.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
