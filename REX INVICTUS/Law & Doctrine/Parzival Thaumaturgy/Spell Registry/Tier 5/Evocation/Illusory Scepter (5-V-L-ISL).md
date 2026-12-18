---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Illusory Scepter"
  - "Illusory Scepter"
  - "5-V-L-ISL"
registry_id: 5-V-L-ISL
attribute_code: "5·Evo·Fire·cone (30)·Self·Up to 1 minute"
incantation: "Tuire-Neporse"
tier: 5
school: Evocation
affinity: V
grade: L
pz_total: 1804.1
pz_quantum: 19109.4
t_e: 2.64
updated: 2026-11-28
---

**Illusory Scepter** (`5-V-L-ISL`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,804 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 2.64 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Illusory Scepter** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-V-L-ISL` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Fire·cone (30)·Self·Up to 1 minute` |
| Incantation | *Tuire-Neporse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | cone (30) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 8d6 fire (mean 28) |
| Injury by tier | T5: 8d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Warlock |

### Effect

Dreamforce condenses into an ancient scepter in the caster's hand. When cast, and as an action on later turns, the scepter sprays dark red demonic flames in a 30-foot cone; each creature there makes a Dexterity resistance check, taking 8d6 fire damage on a failure or half on a success.

### Mechanism

The field shapes dreamforce into a focus that converts it into flame on command, which lets the caster attack inside realms that reject every power except dreamforce.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 dream spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 665 |
| Source figures | cast time: instant; range: short; cost: dreamforce; other: Spell model transmitted by chip in Dreamscape |
| How it was derived or tested | Chip supplied the model after diagnosing that Dreamscape rejects all non-dreamforce powers. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Demonic flame spray, cone 30 ft | `28 HP * 0.7 Pz/HP * (0.666*(9.144 m)^2 = 55.7 m^2) / 0.7 m^2` | 1,559 |
| Dreamforce scepter body (about 2 kg) | `3 Pz/kg * 2 kg` | 6.0 |
| Pattern cost | `0.01 × Q5 × (1 + 0.25)` | 239 |

| Quantity | Value |
|---|---|
| Effect energy | 1,565 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,804 Pz** (2,706.1 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.0944 |
| Energy-equivalent tier T_E | 2.64 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Cone size and dice are chosen and one spray is costed; the text shows a short-range spray that burned away part of a dream creature's face.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Illusory Scepter (5-V-L-ISL) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | cone (30) | 2 | `0000000000101` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Tuire-Neporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Rituire-Neporse* · T7: *Mituire-Neporse* · T8: *Nituire-Neporse* · T9: *Xyituire-Neporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 2→11 | 2 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#41a985`.

![[Illusory Scepter (5-V-L-ISL) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.977 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.983 | `#0074ff` (495 nm eq.) | source grid |
| Area | cone (30) | 0.056 | 0.906 | `#ff2200` (683 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.26. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Fire`; the k4 to k6 lines (cone (30), Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Fire` |
| Standard spectrometer detection range | 4.25 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 301 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (9.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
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
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Sun Scorching Nirvana (7-V-L-SSNS)|Sun Scorching Nirvana]] (7) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2).


---

## Tactical Assessment

A sidearm for dream realms and other spaces that block normal power; in ordinary battle it is a short-range flamethrower.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
