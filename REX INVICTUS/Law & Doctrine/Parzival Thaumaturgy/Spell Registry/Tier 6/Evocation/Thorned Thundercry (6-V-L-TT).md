---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-6
  - spell/evocation
  - source/wmw
aliases:
  - "6th Tier Spell: Thorned Thundercry"
  - "Thorned Thundercry"
  - "6-V-L-TT"
registry_id: 6-V-L-TT
attribute_code: "6·Evo·Thunder·cone (90)·Self·Instantaneous"
incantation: "Ruder-Nipor"
tier: 6
school: Evocation
affinity: V
grade: L
pz_total: 28888.1
pz_quantum: 51944.6
t_e: 5.41
updated: 2026-11-28
---

**Thorned Thundercry** (`6-V-L-TT`) is a 6th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **28,888 Pz** against a slot quantum of 51,945 Pz, which puts its energy-equivalent tier at T_E 5.41 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 6 Workings]]
      - [[Evocation]]
        - **Thorned Thundercry** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `6-V-L-TT` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `6·Evo·Thunder·cone (90)·Self·Instantaneous` |
| Incantation | *Ruder-Nipor* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 6th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | cone (90) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 12d10 thunder (mean 66) |
| Injury by tier | T6: 12d10 |
| Resistance check | constitution; on success: half injury |
| Delivery | aimed ranged working |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

Five lightning rays strike from different angles at one creature within 120 feet to cut off its retreat, each dealing 4d10 lightning damage on a hit. A giant Thorned Thunderbird phantom then cries out in a 90-foot cone; creatures there make a Constitution resistance check, taking 12d10 thunder damage on a failure or half on a success.

### Mechanism

The bloodline fires five fast discharge channels to box the target in, then a phantom of the ancestral bird releases a sound front carrying charge through the whole cone.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 5 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 689 |
| Source figures | cast time: fast, concealed; other: Five rays from different angles plus a giant Thorned Thunderbird phantom |
| How it was derived or tested | Observed in combat; no measurement beyond chip identification. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Five lightning rays | `22 HP * 0.3 Pz/HP * F 0.5 * 5` | 16.5 |
| Thunderbird cry, cone 90 ft | `66 HP * 0.6 Pz/HP * (0.666*(27.432 m)^2 = 501.2 m^2) / 0.7 m^2` | 28,352 |
| Pattern cost | `0.01 × Q6 × (1 + 0.00)` | 519 |

| Quantity | Value |
|---|---|
| Effect energy | 28,369 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **28,888 Pz** (43,332.2 kJ) |
| Slot quantum Q6 | 51,945 Pz |
| Field gain (draw / quantum) | 0.556 |
| Energy-equivalent tier T_E | 5.41 |
| Handling points | 0.00 |
| Grade score | -0.29 → L |

**Handling flags:** none.

**Assumptions:** Dice and cone size are chosen; the text shows five rays from different angles, a Thunderbird phantom, and sound waves carrying thunder and lightning, all cast quickly and concealed.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Thorned Thundercry (6-V-L-TT) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 6 | 6 | `0000000001101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Thunder | 13 | `0000000011011` |
| k4 Area | cone (90) | 44 | `0000001011001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Ruder-Nipor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T7: *Miruder-Nipor* · T8: *Niruder-Nipor* · T9: *Xyiruder-Nipor*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 3→0 4→1 | 4 |
| k4 Area | 0→9 3→12 4→0 6→2 | 4 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#727aa2`.

![[Thorned Thundercry (6-V-L-TT) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 6 | 0.600 | 1.000 | `#00ebff` (520 nm eq.) | source grid |
| Damage | Thunder | 0.929 | 0.947 | `#dc00ff` (421 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.835 | `#ff0028` (700 nm eq.) | source grid |
| Area | cone (90) | 0.125 | 0.893 | `#ff8300` (662 nm eq.) | RI half-step |
| Range | Self | 0.706 | 0.994 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.46. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `6·V·Thunder`; the k4 to k6 lines (cone (90), Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `6·V·Thunder` |
| Standard spectrometer detection range | 17.00 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 2,597 Pz (0.05 × Q6) |
| Counter drawn cold (all six layers) | 5,194 Pz (0.10 × Q6) |
| Unravel after completion | 5,194 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Heat, Dark, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `3b 1C 2f 2j` (3x Heat, Dark, 2x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 4,815 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 6th Tier quantum of 51,945 Pz (55.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 6th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 6 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Thunder and Concussion Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Dragon's Breath (5-V-L-DSBG)|Dragon's Breath]] (5) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5).


---

## Tactical Assessment

A trapping strike: the rays deny dodging, then the cone hits everything nearby. Effective against agile demigods and fast aircraft.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 6 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
