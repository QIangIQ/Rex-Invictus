---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/enchantment
  - source/wmw
aliases:
  - "5th Tier Spell: Chains of Dreams"
  - "Chains of Dreams"
  - "5-E-L-CDA"
registry_id: 5-E-L-CDA
attribute_code: "5·Enc·Psychic·cube (30)·60 feet·Up to 1 minute"
incantation: "Tochar-Borwynse"
tier: 5
school: Enchantment
affinity: E
grade: L
pz_total: 739.2
pz_quantum: 19109.4
t_e: 1.75
updated: 2026-11-28
---

**Chains of Dreams** (`5-E-L-CDA`) is a 5th Tier working of the [[Enchantment]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **739 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 1.75 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Enchantment]]
        - **Chains of Dreams** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-E-L-CDA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Enc·Psychic·cube (30)·60 feet·Up to 1 minute` |
| Incantation | *Tochar-Borwynse* |
| Affinity | E (Enchantment) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Enchantment]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | cube (30) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 6d10 psychic (mean 33) |
| Injury by tier | T5: 6d10 |
| Resistance check | strength; on success: half injury |
| Practitioner lineages | Wizard, Warlock |

### Effect

Dark red chains spread like a spiderweb through a 30-foot cube within range and seal it off, then strike one creature inside like a venomous snake. That creature makes a Strength resistance check; on a failure it is restrained and takes 6d10 psychic damage, and on a success it takes half and is not restrained.

### Mechanism

Dreamforce chains anchor across the space, bar every exit and then lash at one target, wrestling with any rival dreamforce user for control of the region.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 dream spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 730 |
| Source figures | range: area; cost: dreamforce |
| How it was derived or tested | No measurement given. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Sealing web across the cube, capacity about 500 degrees | `500 degrees * 1 Pz/degree` | 500 |
| Chain strike on one target | `33 HP * 0.02 Pz/HP * F 0.5` | 0.33 |
| Pattern cost | `0.01 × Q5 × (1 + 0.25)` | 239 |

| Quantity | Value |
|---|---|
| Effect energy | 500 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **739 Pz** (1,108.8 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.0387 |
| Energy-equivalent tier T_E | 1.75 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Cube size, capacity and dice are chosen; the text shows chains sealing the whole space like a spiderweb and striking like a snake.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Chains of Dreams (5-E-L-CDA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Enchantment | 3 | `0000000000111` |
| k3 Damage | Psychic | 10 | `0000000010101` |
| k4 Area | cube (30) | 12 | `0000000011001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Tochar-Borwynse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritochar-Borwynse* · T7: *Mitochar-Borwynse* · T8: *Nitochar-Borwynse* · T9: *Xyitochar-Borwynse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 2→0 | 3 |
| k3 Damage | 0→10 2→12 4→1 | 3 |
| k4 Area | 0→9 3→12 4→0 | 3 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#14c996`.

![[Chains of Dreams (5-E-L-CDA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Psychic | 0.714 | 0.977 | `#004dff` (486 nm eq.) | source grid |
| School | Enchantment | 0.375 | 0.992 | `#20ff00` (588 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.983 | `#0074ff` (495 nm eq.) | source grid |
| Area | cube (30) | 0.333 | 0.986 | `#5bff00` (600 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.996 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.87. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·E·Psychic`; the k4 to k6 lines (cube (30), 60 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·E·Psychic` |
| Standard spectrometer detection range | 2.72 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Dark, Potential, Introspection, Hopelessness and the school lean is Within, Introspection, Flexibility, Hope. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1C 1F 2G 1h` (Within, Dark, Potential, 2x Introspection, Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 123 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (3.9% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Enchantment school with aspect lean Within, Introspection, Flexibility, Hope. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Enchantment]] |
| Affinity | [[Enchantment]] (E) |
| Function | [[Area Destruction]] |
| Element | [[Psychic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5) · [[Corrosion (5-T-L-CRR)|Corrosion]] (5) · [[Dragon's Breath (5-V-L-DSBG)|Dragon's Breath]] (5) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5).


---

## Tactical Assessment

A containment and duel tool for dream realms and contaminated zones, where it also contests an enemy's hold over the local dreamforce.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Enchantment]] · [[Spell Breakdown Procedure]] · [[Parzival]]
