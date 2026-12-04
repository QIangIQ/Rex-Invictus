---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/abjuration
  - source/wmw
aliases:
  - "3rd Tier Spell: Lightning Armour"
  - "Lightning Armour"
  - "3-A-L-LAG"
registry_id: 3-A-L-LAG
attribute_code: "3·Abj·Lightning·None·Self·10 minutes"
incantation: "Lanin-’pors"
tier: 3
school: Abjuration
affinity: A
grade: L
pz_total: 185.8
pz_quantum: 2586.2
t_e: 0.37
updated: 2026-11-28
---

**Lightning Armour** (`3-A-L-LAG`) is a 3rd Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **186 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 0.37 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Abjuration]]
        - **Lightning Armour** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-A-L-LAG` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Abj·Lightning·None·Self·10 minutes` |
| Incantation | *Lanin-’pors* |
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
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 2d8 lightning (mean 9) |
| Injury by tier | T3: 2d8 |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

A layer of lightning covers the caster. It absorbs up to 100 points of attack power, and a creature that hits the caster with a melee attack takes 2d8 lightning damage.

### Mechanism

A bloodline current flows in a thin shell over the body, spreading incoming force and discharging into anything that strikes it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (Thorned Thunderbird) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 688 |
| Source figures | range: self |
| How it was derived or tested | Classified by the chip from bloodline activity. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Ward capacity about 100 degrees (rank 2 band) | `100 degrees * 1 Pz/degree` | 100 |
| Shock to melee attackers (3 hits) | `9 HP * 0.3 Pz/HP * F 0.5 * 3` | 4.0 |
| [upkeep] live current across the armour | `0.05 Pz/s * 600 s` | 30.0 |
| Pattern cost | `0.01 × Q3 × (1 + 1.00)` | 51.7 |

| Quantity | Value |
|---|---|
| Effect energy | 104 Pz |
| Upkeep energy | 30.0 Pz (0.05 Pz/s) |
| **Total draw** | **186 Pz** (278.7 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.0718 |
| Energy-equivalent tier T_E | 0.37 |
| Handling points | 1.00 |
| Grade score | 0.00 → L |

**Handling flags:** fragile.

**Assumptions:** Capacity, retaliation dice, duration and upkeep are chosen; the text only says the caster donned a layer of lightning armour.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Lightning Armour (3-A-L-LAG) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | Lightning | 5 | `0000000001011` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 10 minutes | 4 | `0000000001001` |

### Incantation

Spoken as **Lanin-’pors** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilanin-’pors* · T5: *Tilanin-’pors* · T6: *Rilanin-’pors* · T7: *Milanin-’pors* · T8: *Nilanin-’pors* · T9: *Xyilanin-’pors*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 3→10 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#75ad3f`.

![[Lightning Armour (3-A-L-LAG) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Lightning | 0.429 | 0.992 | `#00ff25` (571 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.956 | `#ff0028` (700 nm eq.) | source grid |
| Duration | 10 minutes | 0.263 | 0.999 | `#bdff00` (621 nm eq.) | source grid |
| Range | Self | 0.706 | 0.921 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.27. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·A·Lightning`; the k4 to k6 lines (None, Self, 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·A·Lightning` |
| Standard spectrometer detection range | 1.36 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 265 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Heat, Light, Movement and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 2b 1c 1H 1i` (Within, 2x Heat, Light, Rigidity, Hope).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 31.0 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (7.2% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Wards and Shields]], [[Light and Radiance]], [[Precision Strikes]] |
| Element | [[Lightning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Ring of Fire Resistance (3-A-L-RFRG)|Ring of Fire Resistance]] (3) · [[Lightning Lure (0-V-L-LLH)|Lightning Lure]] (0) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Floating Light (3-A-L-FLO)|Floating Light]] (3) · [[Electric Jolt (0-V-L-EJ)|Electric Jolt]] (0).


---

## Tactical Assessment

A light personal defence for skirmishers who close to melee range, pairing well with Wings of Lightning for hit-and-run attacks.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
