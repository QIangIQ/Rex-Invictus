---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/conjuration
  - source/wmw
aliases:
  - "5th Tier Spell: Void Devourer"
  - "Void Devourer"
  - "5-P-L-VDI"
registry_id: 5-P-L-VDI
attribute_code: "5·Con·Force·sphere (30)·Self·Instantaneous"
incantation: "Teton-Sorpor"
tier: 5
school: Conjuration
affinity: P
grade: L
pz_total: 26191.1
pz_quantum: 19109.4
t_e: 5.32
updated: 2026-11-28
---

**Void Devourer** (`5-P-L-VDI`) is a 5th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **26,191 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 5.32 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Conjuration]]
        - **Void Devourer** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-P-L-VDI` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Con·Force·sphere (30)·Self·Instantaneous` |
| Incantation | *Teton-Sorpor* |
| Affinity | P (Pure field construct) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | Self |
| Area | sphere (30) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 8d10 force (mean 44) |
| Injury by tier | T5: 8d10 |
| Resistance check | strength; on success: half injury |
| Practitioner lineages | Warlock |

### Effect

A lion phantom opens a mouth like a black hole and pulls everything within 30 feet toward it. Each creature there makes a Strength resistance check, taking 8d10 force damage and being pulled to the mouth on a failure, or half damage on a success; loose structures are torn from their foundations.

### Mechanism

The field folds space into a sink at the phantom's mouth so matter around it falls inward, distorting and breaking apart as it goes.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 (enemy) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 532 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |
| Base working | [[Supermassive Black Hole (10-C-X-SBH)]] |
| Consistency pass (2026-11-28) | Charged 39,700 Pz, 76% of a rank 4 reservoir. Capped at half the Tier 5 reservoir. Supermassive Black Hole is only a thematic link. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Suction and distortion, sphere 30 ft | `44 HP * 0.4 Pz/HP * (4*pi*(9.144 m)^2 = 1050.7 m^2) / 0.7 m^2, x 0.658 (consistency pass)` | 17,390 |
| Uprooting a bell tower (about 200 t raised 10 m) | `2e5 kg * 9.81 * 10 m / 1500, x 0.658 (consistency pass)` | 8,610 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 26,000 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **26,191 Pz** (39,286.6 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 1.37 |
| Energy-equivalent tier T_E | 5.32 |
| Handling points | 0.00 |
| Grade score | 0.16 → L |

**Handling flags:** none.

**Assumptions:** Radius, dice and the tower mass are chosen; the text shows everything nearby distorting and vanishing into the mouth and a bell tower uprooted by the suction.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Void Devourer (5-P-L-VDI) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | sphere (30) | 31 | `0000000111111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Teton-Sorpor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Riteton-Sorpor* · T7: *Miteton-Sorpor* · T8: *Niteton-Sorpor* · T9: *Xyiteton-Sorpor*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 1→10 2→11 3→12 4→0 5→1 | 6 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#707d73`.

![[Void Devourer (5-P-L-VDI) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.990 | `#3bff00` (593 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.932 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (30) | 0.861 | 0.937 | `#8000ff` (442 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.42. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·C·Force`; the k4 to k6 lines (sphere (30), Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·C·Force` |
| Standard spectrometer detection range | 16.18 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2a 1e 1F 1G 3j` (2x Beyond, Prodigious, Potential, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 4,365 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.37 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 5th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Pure]] (P) |
| Function | [[Area Destruction]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Supermassive Black Hole (10-C-X-SBH)|Supermassive Black Hole]] (base) · [[Flying Palm (5-P-L-FPY)|Flying Palm]] (5) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Ivory Devourer (5-C-L-IDO)|Ivory Devourer]] (5) · [[Explosive Cloudkill (6-C-L-EC)|Explosive Cloudkill]] (6) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5) · [[Chains of Dreams (5-E-L-CDA)|Chains of Dreams]] (5).


---

## Tactical Assessment

A breaching and extraction tool that tears down cover and pulls defenders out of fortifications. It also exposes buried structures, as the source shows when it uncovered a hidden formation.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
