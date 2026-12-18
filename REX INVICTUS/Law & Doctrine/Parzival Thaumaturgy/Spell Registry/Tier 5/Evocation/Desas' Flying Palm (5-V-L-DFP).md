---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Desas' Flying Palm"
  - "Desas' Flying Palm"
  - "5-V-L-DFP"
registry_id: 5-V-L-DFP
attribute_code: "5·Evo·Bludgeoning·None·300 feet·Instantaneous"
incantation: "Tudeg-’sphin"
tier: 5
school: Evocation
affinity: V
grade: L
pz_total: 2217.1
pz_quantum: 19109.4
t_e: 2.85
updated: 2026-11-28
---

**Desas' Flying Palm** (`5-V-L-DFP`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2,217 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 2.85 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Desas' Flying Palm** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-V-L-DFP` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Bludgeoning·None·300 feet·Instantaneous` |
| Incantation | *Tudeg-’sphin* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 300 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 10d10 bludgeoning (mean 55) |
| Injury by tier | T5: 10d10 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard |

### Effect

A giant palm wrapped in runes forms in the air and slaps one target or structure within range. A creature takes 10d10 bludgeoning damage, and the impact shakes the ground like an earthquake, cracking buildings within 100 feet.

### Mechanism

The field gathers a large mass of force into a hand shape held together by runes and drives it into the target in one blow, so most of the energy goes into the struck surface and the ground under it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 571 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |
| Base working | [[Arcane Hand (5-P-L-AH)]] |
| Consistency pass (2026-11-28) | Chosen 50 t effective palm mass made it 7 times Flying Palm at the same tier. Set equal to Flying Palm, as Desas' casting of the same spell. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Kinetic energy of the palm (effective 50 t at 30 m/s) | `0.5 * 5e4 kg * (30 m/s)^2 / 1500, x 0.135 (consistency pass)` | 2,026 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 2,026 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2,217 Pz** (3,325.6 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.116 |
| Energy-equivalent tier T_E | 2.85 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Effective mass, speed, range and dice are chosen; the text shows the palm cracking a protective dome and shaking buildings like an earthquake.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Desas' Flying Palm (5-V-L-DFP) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Bludgeoning | 1 | `0000000000011` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 300 feet | 6 | `0000000001101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Tudeg-’sphin** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritudeg-’sphin* · T7: *Mitudeg-’sphin* · T8: *Nitudeg-’sphin* · T9: *Xyitudeg-’sphin*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 3→11 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6dbc41`.

![[Desas' Flying Palm (5-V-L-DFP) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Bludgeoning | 0.143 | 0.938 | `#ff9900` (657 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Range | 300 feet | 0.353 | 0.989 | `#40ff00` (594 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.35. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Bludgeoning`; the k4 to k6 lines (None, 300 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Bludgeoning` |
| Standard spectrometer detection range | 4.71 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Within, Rigidity, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1b 2f 1H 3j` (Within, Heat, 2x Energy, Rigidity, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 370 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (11.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Movement and Flight]], [[Precision Strikes]] |
| Element | [[Bludgeoning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Arcane Hand (5-P-L-AH)|Arcane Hand]] (base) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Secondary Energy Air Cannon (3-V-L-SEAC)|Secondary Energy Air Cannon]] (3) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Storm (4-V-L-STRR)|Storm]] (4) · [[Void Blade (4-P-L-VB)|Void Blade]] (4).


---

## Tactical Assessment

A shield-breaker for fixed defences: it is aimed at domes, gates and fortified buildings rather than people. The quake effect damages everything around the impact.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
