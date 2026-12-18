---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-6
  - spell/evocation
  - source/wmw
aliases:
  - "6th Tier Spell: Flaming Undead Aves"
  - "Flaming Undead Aves"
  - "6-V-L-FUA"
registry_id: 6-V-L-FUA
attribute_code: "6·Evo·Fire·cone (120)·Self·Instantaneous"
incantation: "Ruire-Napor"
tier: 6
school: Evocation
affinity: V
grade: L
pz_total: 74025.0
pz_quantum: 51944.6
t_e: 6.35
updated: 2026-11-28
---

**Flaming Undead Aves** (`6-V-L-FUA`) is a 6th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **74,025 Pz** against a slot quantum of 51,945 Pz, which puts its energy-equivalent tier at T_E 6.35 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 6 Workings]]
      - [[Evocation]]
        - **Flaming Undead Aves** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `6-V-L-FUA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `6·Evo·Fire·cone (120)·Self·Instantaneous` |
| Incantation | *Ruire-Napor* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 6th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | cone (120) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 15d10 fire (mean 82.5) |
| Injury by tier | T6: 15d10 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

The caster becomes a giant bird of flame and sweeps fire over a 120-foot cone. Each creature there makes a Dexterity resistance check, taking 15d10 fire damage on a failure or half on a success. The caster pays for the working with their own life force.

### Mechanism

The caster burns their own life force as fuel and releases it through the bloodline phoenix form as a firestorm hot enough to set space itself burning at a world boundary.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 5 Arcane Art (Scarlet Eye) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 574, 576 |
| Source figures | cost: burns life force |
| How it was derived or tested | Observed only. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Firestorm from the spread wings, cone 120 ft | `82.5 HP * 0.7 Pz/HP * (0.666*(36.576 m)^2 = 891.0 m^2) / 0.7 m^2` | 73,506 |
| Pattern cost | `0.01 × Q6 × (1 + 0.00)` | 519 |

| Quantity | Value |
|---|---|
| Effect energy | 73,506 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **74,025 Pz** (111,037.6 kJ) |
| Slot quantum Q6 | 51,945 Pz |
| Field gain (draw / quantum) | 1.43 |
| Energy-equivalent tier T_E | 6.35 |
| Handling points | 0.00 |
| Grade score | 0.18 → L |

**Handling flags:** none.

**Assumptions:** Cone size and dice are chosen; the text shows it badly injuring two rank 5s and burning the clouds away. The life-force price is outside this budget and is left to the caster factor.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Flaming Undead Aves (6-V-L-FUA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 6 | 6 | `0000000001101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | cone (120) | 43 | `0000001010111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Ruire-Napor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T7: *Miruire-Napor* · T8: *Niruire-Napor* · T9: *Xyiruire-Napor*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 1→10 2→11 4→0 6→2 | 5 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#66917c`.

![[Flaming Undead Aves (6-V-L-FUA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 6 | 0.600 | 1.000 | `#00ebff` (520 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.952 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.835 | `#ff0028` (700 nm eq.) | source grid |
| Area | cone (120) | 0.014 | 0.842 | `#ff0018` (696 nm eq.) | RI half-step |
| Range | Self | 0.706 | 0.994 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.87. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `6·V·Fire`; the k4 to k6 lines (cone (120), Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `6·V·Fire` |
| Standard spectrometer detection range | 27.21 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 2,597 Pz (0.05 × Q6) |
| Counter drawn cold (all six layers) | 5,194 Pz (0.10 × Q6) |
| Unravel after completion | 5,194 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 12,338 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.43 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 6th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 6th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 6 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Sun Scorching Nirvana (7-V-L-SSNS)|Sun Scorching Nirvana]] (7) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2).


---

## Tactical Assessment

A last-resort strike that can break a pursuit by two peers at once, at a lasting cost to the caster. It is useful as a deterrent: the threat of it shapes how close the enemy dares to press.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 6 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
