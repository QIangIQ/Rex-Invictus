---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/abjuration
  - source/wmw
aliases:
  - "5th Tier Spell: Bloodline Shield"
  - "Bloodline Shield"
  - "5-A-L-BSO"
registry_id: 5-A-L-BSO
attribute_code: "5·Abj·Bludgeoning·None·Self·1 minute"
incantation: "Tadeg-’pore"
tier: 5
school: Abjuration
affinity: A
grade: L
pz_total: 1049.0
pz_quantum: 19109.4
t_e: 2.10
updated: 2026-11-28
---

**Bloodline Shield** (`5-A-L-BSO`) is a 5th Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,049 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 2.10 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Abjuration]]
        - **Bloodline Shield** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-A-L-BSO` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Abj·Bludgeoning·None·Self·1 minute` |
| Incantation | *Tadeg-’pore* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Abjuration]] |
| Casting time | 1 reaction |
| Range | Self |
| Area | single point or target |
| Duration | 1 minute |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 8d10 bludgeoning (mean 44) |
| Injury by tier | T5: 8d10 |
| Delivery | aimed melee working |
| Practitioner lineages | Warlock |

### Effect

A black-scaled shield carved with Giant Kemoyin Serpents and wreathed in crimson lightning appears in front of the caster and absorbs up to 800 points of attack power. As an action the caster can bring it down on one creature within 30 feet like a falling mountain (Shield Strike), dealing 8d10 bludgeoning damage.

### Mechanism

The bloodline projects its ancestral serpent as a field shield; the carved serpents act on attacks that reach them, biting and breaking weapons, and the shield's mass of field can be dropped onto a foe.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 (Leylin) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 505, 517, 574 |
| Source figures | other: Shield Strike: the shield is dropped onto a foe like a mountain |
| How it was derived or tested | Observed in spatial rift fights. |
| Base working | [[Shield (1-P-L-SHL)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Ward capacity about 800 degrees | `800 degrees * 1 Pz/degree` | 800 |
| Shield Strike slam on one target | `44 HP * 0.46 Pz/HP * F 0.5` | 10.1 |
| Pattern cost | `0.01 × Q5 × (1 + 0.25)` | 239 |

| Quantity | Value |
|---|---|
| Effect energy | 810 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,049 Pz** (1,573.5 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.0549 |
| Energy-equivalent tier T_E | 2.10 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** reaction cast.

**Assumptions:** Capacity, slam dice and range are chosen; the text shows a chanted ancient incantation, a black-scaled shield with crimson lightning that stopped a devilish pike, and the Shield Strike slam.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Bloodline Shield (5-A-L-BSO) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | Bludgeoning | 1 | `0000000000011` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 1 minute | 1 | `0000000000011` |

### Incantation

Spoken as **Tadeg-’pore** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritadeg-’pore* · T7: *Mitadeg-’pore* · T8: *Nitadeg-’pore* · T9: *Xyitadeg-’pore*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#947959`.

![[Bloodline Shield (5-A-L-BSO) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Bludgeoning | 0.143 | 0.938 | `#ff9900` (657 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Duration | 1 minute | 0.105 | 0.925 | `#ff6300` (668 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.02. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·A·Bludgeoning`; the k4 to k6 lines (None, Self, 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·A·Bludgeoning` |
| Standard spectrometer detection range | 3.24 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Within, Rigidity, 2x Movement and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `2A 2H 1i 1j` (2x Within, 2x Rigidity, Hope, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 175 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (5.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Wards and Shields]], [[Precision Strikes]] |
| Element | [[Bludgeoning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Shield (1-P-L-SHL)|Shield]] (base) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Ring of Fire Resistance (3-A-L-RFRG)|Ring of Fire Resistance]] (3) · [[Secondary Energy Air Cannon (3-V-L-SEAC)|Secondary Energy Air Cannon]] (3) · [[Soul Armour (5-A-L-SAU)|Soul Armour]] (5) · [[Scale Shield (4-A-L-SSL)|Scale Shield]] (4) · [[Thunderstorm Shield (4-A-L-TSN)|Thunderstorm Shield]] (4) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5).


---

## Tactical Assessment

A defensive answer to heavy strikes from Morning Star peers and an opening for a counterattack. Several shields can be raised together against many small attacks, as shown later in the source.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
