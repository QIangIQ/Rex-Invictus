---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Soaring Demonic Phoenix"
  - "Soaring Demonic Phoenix"
  - "5-V-L-SDP"
registry_id: 5-V-L-SDP
attribute_code: "5·Evo·Fire·sphere (20)·120 feet·Instantaneous"
incantation: "Tuire-Somul"
tier: 5
school: Evocation
affinity: V
grade: L
pz_total: 25875.1
pz_quantum: 19109.4
t_e: 5.30
updated: 2026-11-28
---

**Soaring Demonic Phoenix** (`5-V-L-SDP`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **25,875 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 5.30 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Soaring Demonic Phoenix** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-V-L-SDP` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Fire·sphere (20)·120 feet·Instantaneous` |
| Incantation | *Tuire-Somul* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | sphere (20) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 10d10 fire (mean 55) |
| Injury by tier | T5: 10d10 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Warlock |

### Effect

A huge phantom phoenix of black fire slams into a target within range and spreads its flames 20 feet around it. Creatures there make a Dexterity resistance check, taking 10d10 fire damage on a failure or half on a success; the black flame eats active spell formations and energy shields it touches.

### Mechanism

A mutated fire technique fused with a bloodline gaze: the black flame consumes the radiant energy of what it touches, so spell light and field defences are fed into the fire instead of resisting it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 Arcane Art (Dark Fireplume) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 577, 596 |
| Source figures | no figures given |
| How it was derived or tested | Product of the chip's Fireplume and Kemoyin's Pupil fusion. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Black-fire phoenix impact, sphere 20 ft | `55 HP * 0.7 Pz/HP * (4*pi*(6.096 m)^2 = 467.0 m^2) / 0.7 m^2` | 25,684 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 25,684 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **25,875 Pz** (38,812.6 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 1.35 |
| Energy-equivalent tier T_E | 5.30 |
| Handling points | 0.00 |
| Grade score | 0.15 → L |

**Handling flags:** none.

**Assumptions:** Radius and dice are chosen; the text shows it devouring the opponent's radiation energy and breaking a residence's spell formations.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Soaring Demonic Phoenix (5-V-L-SDP) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | sphere (20) | 30 | `0000000111101` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Tuire-Somul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Rituire-Somul* · T7: *Mituire-Somul* · T8: *Nituire-Somul* · T9: *Xyituire-Somul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 2→11 3→12 4→0 5→1 | 5 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#7aa560`.

![[Soaring Demonic Phoenix (5-V-L-SDP) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.977 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (20) | 0.833 | 0.946 | `#5a00ff` (450 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.949 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.41. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Fire`; the k4 to k6 lines (sphere (20), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Fire` |
| Standard spectrometer detection range | 16.09 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 4,313 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.35 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 5th Tier pattern; a degraded pattern falls back to the quantum. |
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

Similar workings: [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Sun Scorching Nirvana (7-V-L-SSNS)|Sun Scorching Nirvana]] (7) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2).


---

## Tactical Assessment

A counter to fortified positions protected by energy shields and formations, since it eats the protection before the structure. Effective against shielded vehicles and warded command posts.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
