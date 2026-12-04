---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Fire Rain Annihilation"
  - "Fire Rain Annihilation"
  - "5-V-M-FRA"
  - "Fire Rain Annihilation (Kason's final technique)"
registry_id: 5-V-M-FRA
attribute_code: "5·Evo·Fire·cylinder (5280)·1 mile·Up to 1 minute"
incantation: "Tuire-Xaiypse"
tier: 5
school: Evocation
affinity: V
grade: M
pz_total: 47286.6
pz_quantum: 19109.4
t_e: 5.91
updated: 2026-11-28
---

**Fire Rain Annihilation** (`5-V-M-FRA`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **47,287 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 5.91 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Fire Rain Annihilation** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-V-M-FRA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Fire·cylinder (5280)·1 mile·Up to 1 minute` |
| Incantation | *Tuire-Xaiypse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 minute |
| Range | 1 mile |
| Area | cylinder (5280) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 20d6 fire (mean 70) |
| Injury by tier | T5: 20d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Warlock, Sorcerer |

### Effect

Four fire workings fuse into a rain of meteors and fire over a huge area, each fragment carrying over a thousand degrees of power. The ground breaks into a lava sea; creatures in the area make a Dexterity save for half.

### Mechanism

Burning Zone, Blazing Attachment, Lava Region and Meteor Descent stack into one field; the meteors carry the energy down and the lava field keeps the ground molten.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 Morning Star final technique (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 398, 399 |
| Source figures | degrees: each wisp of fire over a thousand degrees; range: vast area around a city; other: fusion of four innate spells: Burning Zone (rank 1), Blazing Attachment (rank 2), Lava Region (rank 3), Meteor Descent (rank 4) |
| How it was derived or tested | Seen as a holographic battle record; the area stayed an active volcano field, and Morning Stars later agreed not to use final techniques on the continent. |
| Base working | [[Meteor Swarm (9-V-L-MST)]] |
| Consistency pass (2026-11-28) | The model read 'each wisp over a thousand degrees' as power degrees; it is a temperature. Re-priced as an all-out final technique at 90% of a rank 4 reservoir. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Fire wisps (over 1000 degrees each) | `1000 wisps x 1000 degrees x 1 Pz/degree, x 0.047 (consistency pass)` | 47,000 |
| Pattern cost | `0.01 × Q5 × (1 + 0.50)` | 287 |

| Quantity | Value |
|---|---|
| Effect energy | 47,000 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **47,287 Pz** (70,930.0 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 2.47 |
| Energy-equivalent tier T_E | 5.91 |
| Handling points | 0.50 |
| Grade score | 0.95 → M |

**Handling flags:** concentration, long cast.

**Assumptions:** The number of wisps is an order-of-magnitude choice. Melting of the crust is left out and taken as released geothermal energy. Radius and cast time chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Fire Rain Annihilation (5-V-M-FRA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | cylinder (5280) | 38 | `0000001001101` |
| k5 Range | 1 mile | 0 | `0000000000001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Tuire-Xaiypse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Rituire-Xaiypse* · T7: *Mituire-Xaiypse* · T8: *Nituire-Xaiypse* · T9: *Xyituire-Xaiypse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 2→11 3→12 6→2 | 4 |
| k5 Range | 0→8 | 1 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#40be8c`.

![[Fire Rain Annihilation (5-V-M-FRA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.977 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.983 | `#0074ff` (495 nm eq.) | source grid |
| Area | cylinder (5280) | 0.597 | 0.995 | `#00f1ff` (521 nm eq.) | RI half-step |
| Range | 1 mile | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.67. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Fire`; the k4 to k6 lines (cylinder (5280), 1 mile, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Fire` |
| Standard spectrometer detection range | 21.75 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 7,881 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 2.47 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 5th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Meteor Swarm (9-V-L-MST)|Meteor Swarm]] (base) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Sun Scorching Nirvana (7-V-L-SSNS)|Sun Scorching Nirvana]] (7) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2).


---

## Tactical Assessment

A strategic weapon equal to a large bombardment; its use on a continent is banned by agreement among Morning Stars.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
