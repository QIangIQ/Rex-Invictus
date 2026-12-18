---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/evocation
  - source/wmw
aliases:
  - "3rd Tier Spell: Secondary Energy Air Cannon"
  - "Secondary Energy Air Cannon"
  - "3-V-L-SEAC"
registry_id: 3-V-L-SEAC
attribute_code: "3·Evo·Bludgeoning·None·60 feet·Instantaneous"
incantation: "Ludeg-’wyn"
tier: 3
school: Evocation
affinity: V
grade: L
pz_total: 176.4
pz_quantum: 2586.2
t_e: 0.32
updated: 2026-11-28
---

**Secondary Energy Air Cannon** (`3-V-L-SEAC`) is a 3rd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **176 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 0.32 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Evocation]]
        - **Secondary Energy Air Cannon** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-V-L-SEAC` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Evo·Bludgeoning·None·60 feet·Instantaneous` |
| Incantation | *Ludeg-’wyn* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 4d8 bludgeoning (mean 18) |
| Injury by tier | T3: 4d8 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster or summoned genie draws in air, compresses it and fires a light-green air cannonball with strong wind pressure at one target.

### Mechanism

Air is drawn in and compressed into a contained slug, which releases its stored pressure on impact.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (Fog Giant's attack) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 338 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. |
| Base working | [[Gust of Wind (2-V-M-GW)]] |
| Consistency pass (2026-11-28) | Kept: about 150 Pz sits inside the rank 2 band of 80 to 200 degrees. Gust of Wind is a minute-long wind line, so it is a loose base. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Compressing 2.4 kg of air threefold | `(2.4/0.029) mol x 8.314 x 293 K x ln 3 / 1500` | 148 |
| Launching the air mass | `0.5 x 2.4 kg x (60 m/s)^2 / 1500` | 2.9 |
| Pattern cost | `0.01 × Q3 × (1 + 0.00)` | 25.9 |

| Quantity | Value |
|---|---|
| Effect energy | 151 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **176 Pz** (264.7 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.0682 |
| Energy-equivalent tier T_E | 0.32 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Air volume, compression ratio and speed chosen; it was punctured by a 51-degree lance (ch 338), so its rating is likely below that.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Secondary Energy Air Cannon (3-V-L-SEAC) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Bludgeoning | 1 | `0000000000011` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Ludeg-’wyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Viludeg-’wyn* · T5: *Tiludeg-’wyn* · T6: *Riludeg-’wyn* · T7: *Miludeg-’wyn* · T8: *Niludeg-’wyn* · T9: *Xyiludeg-’wyn*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#82b755`.

![[Secondary Energy Air Cannon (3-V-L-SEAC) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Bludgeoning | 0.143 | 0.988 | `#ff9900` (657 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.956 | `#ff0028` (700 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.959 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.25. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·V·Bludgeoning`; the k4 to k6 lines (None, 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·V·Bludgeoning` |
| Standard spectrometer detection range | 1.33 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Within, Rigidity, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1b 2f 1H 3j` (Within, Heat, 2x Energy, Rigidity, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 29.4 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (6.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Bludgeoning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Gust of Wind (2-V-M-GW)|Gust of Wind]] (base) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Lance of Corrosion (3-V-L-LCN)|Lance of Corrosion]] (3) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2).


---

## Tactical Assessment

Knocks back infantry and light drones; a pointed counter attack pops it like a balloon.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
