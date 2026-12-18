---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Darkness Crunch"
  - "Darkness Crunch"
  - "4-V-L-DC"
registry_id: 4-V-L-DC
attribute_code: "4·Evo·Piercing·None·120 feet·Instantaneous"
incantation: "Vuix-’mul"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 89.5
pz_quantum: 7029.9
t_e: -0.36
updated: 2026-11-28
---

**Darkness Crunch** (`4-V-L-DC`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **89.5 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E -0.36 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Darkness Crunch** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-DC` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Piercing·None·120 feet·Instantaneous` |
| Incantation | *Vuix-’mul* |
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
| Injury | 10d10 piercing (mean 55) |
| Injury by tier | T4: 10d10 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster draws in dark particles and launches the head of a dark creature with razor fangs at one target as a ranged attack. On a hit the jaws close over the target for 10d10 piercing damage.

### Mechanism

The field pulls a large quantity of ambient darkness particles into a shaped projectile with hard fang edges that bites when it reaches the target.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 686, 687 |
| Source figures | range: projectile; cost: a huge amount of darkness elemental particles; other: Lost on the central continent for thousands of years |
| How it was derived or tested | Chip conjectured the spell model in seconds from combat observation; Leylin judged it died out because the continent lacked dense darkness particles. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Fanged darkness head closing on one target | `55 HP * 0.35 Pz/HP * F 1.0` | 19.2 |
| Pattern cost | `0.01 × Q4 × (1 + 0.00)` | 70.3 |

| Quantity | Value |
|---|---|
| Effect energy | 19.2 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **89.5 Pz** (134.2 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0127 |
| Energy-equivalent tier T_E | -0.36 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Dice are chosen and whole-body delivery is used because the jaws close over the target. The text gives that it needs a huge amount of darkness particles and was lost for thousands of years.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Darkness Crunch (4-V-L-DC) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Piercing | 8 | `0000000010001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Vuix-’mul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivuix-’mul* · T6: *Rivuix-’mul* · T7: *Mivuix-’mul* · T8: *Nivuix-’mul* · T9: *Xyivuix-’mul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 4→1 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#63c353`.

![[Darkness Crunch (4-V-L-DC) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Piercing | 0.571 | 0.985 | `#00ffec` (529 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.923 | `#ff0028` (700 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.975 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.95. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Piercing`; the k4 to k6 lines (None, 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Piercing` |
| Standard spectrometer detection range | 0.95 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Cold, Hopelessness, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 2f 1I 2j` (Beyond, 2x Energy, Hopelessness, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 14.9 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (1.3% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Concealment and Illusion]], [[Precision Strikes]] |
| Element | [[Piercing Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Void Blade (4-P-L-VB)|Void Blade]] (4) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5) · [[Ground Spear (1-T-L-GSO)|Ground Spear]] (1) · [[Lance of Corrosion (3-V-L-LCN)|Lance of Corrosion]] (3) · [[Secondary Energy Air Cannon (3-V-L-SEAC)|Secondary Energy Air Cannon]] (3) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2).


---

## Tactical Assessment

Useful only where darkness particles are dense, such as at night, underground or in shadow-heavy regions; elsewhere it costs far more than it is worth, which is why it fell out of use.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
