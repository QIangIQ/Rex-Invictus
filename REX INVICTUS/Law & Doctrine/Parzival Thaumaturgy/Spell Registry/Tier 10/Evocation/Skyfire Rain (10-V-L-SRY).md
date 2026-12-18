---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/evocation
  - source/wmw
aliases:
  - "10th Tier Spell: Skyfire Rain"
  - "Skyfire Rain"
  - "10-V-L-SRY"
  - "Skyfire Rain / Blazing Skyfire"
registry_id: 10-V-L-SRY
attribute_code: "10·Evo·Fire·cylinder (150)·1 mile·Up to 1 minute"
incantation: "Zyuire-Xauypse"
tier: 10
school: Evocation
affinity: V
grade: L
pz_total: 1055890.4
pz_quantum: 2836079.4
t_e: 9.01
updated: 2026-11-28
---

**Skyfire Rain** (`10-V-L-SRY`) is a 10th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1.06 MPz Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 9.01 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Evocation]]
        - **Skyfire Rain** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-V-L-SRY` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Evo·Fire·cylinder (150)·1 mile·Up to 1 minute` |
| Incantation | *Zyuire-Xauypse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 1 mile |
| Area | cylinder (150) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 20d6 fire (mean 70) |
| Injury by tier | T10: 20d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Rings of fire darken the sky over a 150-foot-radius, 60-foot-high cylinder and lava falls like rain for 3 rounds. Creatures there take 20d6 fire injury each round (Dexterity resistance check halves).

### Mechanism

The field forms burning rings in the cloud layer and drops molten rock across the region below.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 982, 1015 |
| Source figures | range: large area; cost: legendary slot; Blazing Sceptre version once every 20 days |
| How it was derived or tested | None. |
| Base working | [[Fire Storm (7-V-L-FSS)]] |
| Consistency pass (2026-11-28) | Over 135 times Fire Storm for three tiers' difference. Brought to one band step above the tier-scaled Fire Storm figure. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| lava rain, 3 triggers | `3 x 70 HP x 0.70 x (2 pi r h + pi r^2) / 0.7, x 0.41 (consistency pass)` | 1.02 MPz |
| conjured lava | `2000 kg x 3 Pz/kg, x 0.41 (consistency pass)` | 2,461 |
| Pattern cost | `0.01 × Q10 × (1 + 0.25)` | 35,451 |

| Quantity | Value |
|---|---|
| Effect energy | 1.02 MPz Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1.06 MPz Pz** (1,583,835.6 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.372 |
| Energy-equivalent tier T_E | 9.01 |
| Handling points | 0.25 |
| Grade score | -0.24 → L |

**Handling flags:** concentration.

**Assumptions:** Area and damage chosen since the source says only large area. Lava mass is the carrier of the fire injury, so its heat is not counted twice.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Skyfire Rain (10-V-L-SRY) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | cylinder (150) | 45 | `0000001011011` |
| k5 Range | 1 mile | 0 | `0000000000001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Zyuire-Xauypse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 1→10 3→12 4→0 6→2 | 5 |
| k5 Range | 0→8 | 1 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#689486`.

![[Skyfire Rain (10-V-L-SRY) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.775 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.951 | `#0074ff` (495 nm eq.) | source grid |
| Area | cylinder (150) | 0.486 | 0.876 | `#00ff76` (554 nm eq.) | RI half-step |
| Range | 1 mile | 0.000 | 0.607 | `#ff0028` (700 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 6.02. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·V·Fire`; the k4 to k6 lines (cylinder (150), 1 mile, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·V·Fire` |
| Standard spectrometer detection range | 102.76 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 175,982 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (37.2% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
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

Similar workings: [[Fire Storm (7-V-L-FSS)|Fire Storm]] (base) · [[Meteor Explosion (10-V-L-MET)|Meteor Explosion]] (10) · [[Sun Scorching Nirvana (7-V-L-SSNS)|Sun Scorching Nirvana]] (7) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Ice Age (10-V-L-IA)|Ice Age]] (10) · [[Legendary Detonation (10-P-L-LD)|Legendary Detonation]] (10) · [[Tornado (10-V-M-TRN)|Tornado]] (10) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5).


---

## Tactical Assessment

Area saturation against massed infantry or a camp; equivalent to a sustained artillery barrage.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
