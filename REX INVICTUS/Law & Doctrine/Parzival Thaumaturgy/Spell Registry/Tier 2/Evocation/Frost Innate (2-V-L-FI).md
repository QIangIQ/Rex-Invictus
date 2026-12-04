---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/evocation
  - source/wmw
aliases:
  - "2nd Tier Spell: Frost Innate"
  - "Frost Innate"
  - "2-V-L-FI"
  - "Frost innate spell"
registry_id: 2-V-L-FI
attribute_code: "2·Evo·Cold·None·Touch·1 round"
incantation: "Hulod-’lixi"
tier: 2
school: Evocation
affinity: V
grade: L
pz_total: 16.9
pz_quantum: 951.4
t_e: -2.03
updated: 2026-11-28
---

**Frost Innate** (`2-V-L-FI`) is a 2nd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **16.9 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -2.03 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Evocation]]
        - **Frost Innate** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-V-L-FI` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Evo·Cold·None·Touch·1 round` |
| Incantation | *Hulod-’lixi* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Touch |
| Area | single point or target |
| Duration | 1 round |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 1d8 cold (mean 4.5) |
| Injury by tier | T2: 1d8 |
| Delivery | aimed melee working |
| Practitioner lineages | Warlock, Sorcerer |

### Effect

A small spinning frost tornado forms in the caster's palm and chills whatever it touches. The caster makes a melee attack against one creature.

### Mechanism

The frost affinity pulls heat out of a small air mass and spins it into a vortex held in the hand.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 339 |
| Source figures | other: Byron incantation 'Frost!'; forms a small frost tornado in the palm |
| How it was derived or tested | Chip histogram showed a new pale blue frost affinity bar after the bloodline imprint healed his sea of consciousness; he shelved further study. |
| Base working | [[Ray of Frost (0-V-L-RF)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Chilling 0.2 kg of air by 40 K | `0.2 x 1005 x 40 / 1500` | 5.4 |
| Cold damage, 1 target | `4.5 HP x 0.9 Pz/HP x F 0.5` | 2.0 |
| Pattern cost | `0.01 × Q2 × (1 + 0.00)` | 9.5 |

| Quantity | Value |
|---|---|
| Effect energy | 7.4 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **16.9 Pz** (25.3 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0178 |
| Energy-equivalent tier T_E | -2.03 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Everything chosen; ch 339 only shows the affinity and a palm-sized frost tornado.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Frost Innate (2-V-L-FI) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Cold | 2 | `0000000000101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Touch | 15 | `0000000011111` |
| k6 Duration | 1 round | 2 | `0000000000101` |

### Incantation

Spoken as **Hulod-’lixi** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihulod-’lixi* · T4: *Vihulod-’lixi* · T5: *Tihulod-’lixi* · T6: *Rihulod-’lixi* · T7: *Mihulod-’lixi* · T8: *Nihulod-’lixi* · T9: *Xyihulod-’lixi*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 2→12 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 3→11 4→12 | 5 |
| k6 Duration | 0→7 2→9 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#babd46`.

![[Frost Innate (2-V-L-FI) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Cold | 0.214 | 1.000 | `#fffa00` (636 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | 1 round | 0.158 | 0.999 | `#ffae00` (653 nm eq.) | source grid |
| Range | Touch | 0.882 | 0.792 | `#9b00ff` (435 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.23. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·V·Cold`; the k4 to k6 lines (None, Touch, 1 round) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·V·Cold` |
| Standard spectrometer detection range | 0.41 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 95.1 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Cold, 2x Death and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1B 2D 2f 1j` (Cold, 2x Death, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 2.8 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (1.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Cold and Ice Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Ray of Frost (0-V-L-RF)|Ray of Frost]] (base) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Mostar Corrosive Ball (2-V-L-MCB)|Mostar Corrosive Ball]] (2) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Lance of Corrosion (3-V-L-LCN)|Lance of Corrosion]] (3) · [[Secondary Energy Air Cannon (3-V-L-SEAC)|Secondary Energy Air Cannon]] (3) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Crimson Palm (2-T-L-CPI)|Crimson Palm]] (2).


---

## Tactical Assessment

A minor ability; mainly a sign of frost affinity that could be grown for icy environments.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
