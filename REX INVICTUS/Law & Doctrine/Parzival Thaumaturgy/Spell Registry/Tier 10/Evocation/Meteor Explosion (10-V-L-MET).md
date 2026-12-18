---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/evocation
  - source/wmw
aliases:
  - "10th Tier Spell: Meteor Explosion"
  - "Meteor Explosion"
  - "10-V-L-MET"
registry_id: 10-V-L-MET
attribute_code: "10·Evo·Fire·sphere (40)·1 mile·Instantaneous"
incantation: "Zyuire-Soeyp"
tier: 10
school: Evocation
affinity: V
grade: L
pz_total: 905493.8
pz_quantum: 2836079.4
t_e: 8.86
updated: 2026-11-28
---

**Meteor Explosion** (`10-V-L-MET`) is a 10th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **905,494 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 8.86 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Evocation]]
        - **Meteor Explosion** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-V-L-MET` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Evo·Fire·sphere (40)·1 mile·Instantaneous` |
| Incantation | *Zyuire-Soeyp* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 1 mile |
| Area | sphere (40) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 20d6 + 20d6 fire (mean 142) |
| Injury by tier | T10: 20d6 + 20d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A meteor strikes a point and explodes in a 40-foot radius, dealing 20d6 fire and 20d6 bludgeoning injury (Dexterity resistance check halves). It is cast instantly as a combo opener.

### Mechanism

The field drives a dense burning mass into the target point and releases it as a heat and blast wave.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 983, 1003, 1150 |
| Source figures | cast_time: instant, combo opener; duration: instant; other: paired with Bigby's Crushing Hand or palm spells |
| How it was derived or tested | None. |
| Base working | [[Meteor Swarm (9-V-L-MST)]] |
| Consistency pass (2026-11-28) | Cost 28% of Meteor Swarm a tier lower. Brought level with Meteor Swarm. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| fire | `70 HP x 0.70 x 4 pi (12.19 m)^2 / 0.7, x 4.05 (consistency pass)` | 529,304 |
| blast | `70 HP x 0.46 x 4 pi (12.19 m)^2 / 0.7, x 4.05 (consistency pass)` | 347,829 |
| Pattern cost | `0.01 × Q10 × (1 + 0.00)` | 28,361 |

| Quantity | Value |
|---|---|
| Effect energy | 877,133 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **905,494 Pz** (1,358,240.7 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.319 |
| Energy-equivalent tier T_E | 8.86 |
| Handling points | 0.00 |
| Grade score | -0.57 → L |

**Handling flags:** none.

**Assumptions:** Modelled as one meteor of Meteor Swarm (20d6 fire plus 20d6 bludgeoning, 40-foot radius).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Meteor Explosion (10-V-L-MET) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | sphere (40) | 33 | `0000001000011` |
| k5 Range | 1 mile | 0 | `0000000000001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Zyuire-Soeyp** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 1→10 6→2 | 3 |
| k5 Range | 0→8 | 1 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#b6567e`.

![[Meteor Explosion (10-V-L-MET) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.775 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (40) | 0.917 | 0.997 | `#cc00ff` (425 nm eq.) | source grid |
| Range | 1 mile | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 5.96. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·V·Fire`; the k4 to k6 lines (sphere (40), 1 mile, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·V·Fire` |
| Standard spectrometer detection range | 95.16 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 150,916 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (31.9% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Meteor Swarm (9-V-L-MST)|Meteor Swarm]] (base) · [[Skyfire Rain (10-V-L-SRY)|Skyfire Rain]] (10) · [[Sun Scorching Nirvana (7-V-L-SSNS)|Sun Scorching Nirvana]] (7) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Ice Age (10-V-L-IA)|Ice Age]] (10) · [[Legendary Detonation (10-P-L-LD)|Legendary Detonation]] (10) · [[Tornado (10-V-M-TRN)|Tornado]] (10) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5).


---

## Tactical Assessment

Opens an engagement by breaking enemy formations and defences before the follow-up strike.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
