---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/evocation
  - source/wmw
aliases:
  - "2nd Tier Spell: Clayde's Heat Forcefield"
  - "Clayde's Heat Forcefield"
  - "2-V-L-CSHF"
  - "Clayde's high-temperature forcefield"
registry_id: 2-V-L-CSHF
attribute_code: "2·Evo·Fire·sphere (5)·Self·until dismissed"
incantation: "Huire-Suporbis"
tier: 2
school: Evocation
affinity: V
grade: L
pz_total: 215.3
pz_quantum: 951.4
t_e: 0.51
updated: 2026-11-28
---

**Clayde's Heat Forcefield** (`2-V-L-CSHF`) is a 2nd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **215 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E 0.51 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Evocation]]
        - **Clayde's Heat Forcefield** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-V-L-CSHF` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Evo·Fire·sphere (5)·Self·until dismissed` |
| Incantation | *Huire-Suporbis* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Evocation]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | sphere (5) |
| Duration | until dismissed |
| Components | somatic (glyph kata) |
| Ritual | no |
| Injury | 2d8 fire (mean 9) |
| Injury by tier | T2: 2d8 |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

A standing flame forcefield surrounds the caster, burning anything that comes close and blunting incoming blows. It wears down under repeated strikes.

### Mechanism

A shell of heated plasma clings to the forcefield boundary, so contact both burns the attacker and spends part of the shield's stored energy.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 innate (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 127 |
| Source figures | degrees: flame of 24 degrees; other: broken after about 20 more strikes at 4.6% per hit |
| How it was derived or tested | Chip tracked forcefield damage per strike until it broke, then scanned Clayde. |
| Base working | [[Fire Shield (4-V-L-FSR)]] |
| Consistency pass (2026-11-28) | Kept at the measured 24 degree flame and the capacity derived from 4.6% damage per strike. Fire Shield carries no ward capacity, so the two differ in function. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| flame (24 degrees) | `24 degrees x 1 Pz/degree` | 24.0 |
| Forcefield capacity | `7.1 degrees per strike / 0.046 damage per strike` | 154 |
| [upkeep] keeping the flame field lit | `0.005 Pz/s x 3600 s (1 hour shown)` | 18.0 |
| Pattern cost | `0.01 × Q2 × (1 + 1.00)` | 19.0 |

| Quantity | Value |
|---|---|
| Effect energy | 178 Pz |
| Upkeep energy | 18.0 Pz (0.005 Pz/s) |
| **Total draw** | **215 Pz** (323.0 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.226 |
| Energy-equivalent tier T_E | 0.51 |
| Handling points | 1.00 |
| Grade score | 0.26 → L |

**Handling flags:** fragile.

**Assumptions:** Capacity derived from a 7.1 degree punch dealing 4.6% damage (ch 127). Upkeep rate and display duration chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Clayde's Heat Forcefield (2-V-L-CSHF) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | sphere (5) | 34 | `0000001000101` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | until dismissed | 32 | `0000001000001` |

### Incantation

Spoken as **Huire-Suporbis** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihuire-Suporbis* · T4: *Vihuire-Suporbis* · T5: *Tihuire-Suporbis* · T6: *Rihuire-Suporbis* · T7: *Mihuire-Suporbis* · T8: *Nihuire-Suporbis* · T9: *Xyihuire-Suporbis*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 2→11 6→2 | 3 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 6→0 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#929786`.

![[Clayde's Heat Forcefield (2-V-L-CSHF) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.996 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.956 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | until dismissed | 0.974 | 0.741 | `#ff00df` (408 nm eq.) | RI half-step |
| Area | sphere (5) | 0.944 | 0.758 | `#f200ff` (417 nm eq.) | source grid |
| Range | Self | 0.706 | 0.880 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.33. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·V·Fire`; the k4 to k6 lines (sphere (5), Self, until dismissed) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·V·Fire` |
| Standard spectrometer detection range | 1.47 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 98.7 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 35.9 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (22.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fire Shield (4-V-L-FSR)|Fire Shield]] (base) · [[Latent Fireball (2-V-L-LF)|Latent Fireball]] (2) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6).


---

## Tactical Assessment

A close-defence aura that punishes melee and grapples; sustained fire breaks it in a few dozen hits.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
