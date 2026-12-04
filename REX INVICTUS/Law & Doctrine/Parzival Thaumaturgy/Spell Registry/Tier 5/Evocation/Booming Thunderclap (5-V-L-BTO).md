---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Booming Thunderclap"
  - "Booming Thunderclap"
  - "5-V-L-BTO"
registry_id: 5-V-L-BTO
attribute_code: "5·Evo·Lightning·line (100)·Self·Instantaneous"
incantation: "Tunin-Lopor"
tier: 5
school: Evocation
affinity: V
grade: L
pz_total: 1943.0
pz_quantum: 19109.4
t_e: 2.71
updated: 2026-11-28
---

**Booming Thunderclap** (`5-V-L-BTO`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,943 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 2.71 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Booming Thunderclap** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-V-L-BTO` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Lightning·line (100)·Self·Instantaneous` |
| Incantation | *Tunin-Lopor* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | line (100) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 8d10 lightning (mean 44) |
| Injury by tier | T5: 8d10 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

A dark blue lightning strike crashes down in a 100-foot line 5 feet wide. Creatures in the line make a Dexterity resistance check, taking 8d10 lightning damage on a failure or half on a success. Passed through an amplifying robe formation, the strike can be several times stronger.

### Mechanism

A family-made art that combines one or two bloodline spells with set energy undulations; the strike itself is modest, and its strength comes from an amplifying formation when one is worn.

### Magus World record

| Field | Value |
|---|---|
| Source rank | Morning Star Arcane Art (family made) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 690 |
| Source figures | other: Built from one or two bloodline spells plus energy undulations and other spell models; Primordial Magic Robe amplifies it fivefold |
| How it was derived or tested | Chip watched the cast and showed only one modest Thunderclap was produced, the power coming from the robe formation. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Instant lightning strike, line 100 ft by 5 ft | `44 HP * 0.3 Pz/HP * (2*30.480 m*1.524 m = 92.9 m^2) / 0.7 m^2` | 1,752 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 1,752 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,943 Pz** (2,914.5 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.102 |
| Energy-equivalent tier T_E | 2.71 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Line size and dice are chosen for the bare strike. The source says the Primordial Magic Robe amplifies it fivefold; that external gain is left out of this budget.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Booming Thunderclap (5-V-L-BTO) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Lightning | 5 | `0000000001011` |
| k4 Area | line (100) | 23 | `0000000101111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Tunin-Lopor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritunin-Lopor* · T7: *Mitunin-Lopor* · T8: *Nitunin-Lopor* · T9: *Xyitunin-Lopor*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 3→0 | 3 |
| k4 Area | 0→9 1→10 2→11 3→12 5→1 | 5 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#26b091`.

![[Booming Thunderclap (5-V-L-BTO) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Lightning | 0.429 | 0.997 | `#00ff25` (571 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Area | line (100) | 0.639 | 0.990 | `#00b5ff` (508 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.29. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Lightning`; the k4 to k6 lines (line (100), Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Lightning` |
| Standard spectrometer detection range | 4.41 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Heat, Light, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `3b 1c 2f 2j` (3x Heat, Light, 2x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 324 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (10.2% of it). |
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
| Element | [[Lightning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Dragon's Breath (5-V-L-DSBG)|Dragon's Breath]] (5) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4).


---

## Tactical Assessment

An instant-discharge opener for Morning Star bloodline casters. The real threat is the amplifying gear, so capturing or disabling the robe neuters it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
