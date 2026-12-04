---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/conjuration
  - source/wmw
aliases:
  - "5th Tier Spell: Ivory Devourer"
  - "Ivory Devourer"
  - "5-C-L-IDO"
registry_id: 5-C-L-IDO
attribute_code: "5·Con·Piercing·sphere (10)·120 feet·Instantaneous"
incantation: "Teix-Semul"
tier: 5
school: Conjuration
affinity: C
grade: L
pz_total: 3401.6
pz_quantum: 19109.4
t_e: 3.27
updated: 2026-11-28
---

**Ivory Devourer** (`5-C-L-IDO`) is a 5th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **3,402 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 3.27 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Conjuration]]
        - **Ivory Devourer** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-C-L-IDO` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Con·Piercing·sphere (10)·120 feet·Instantaneous` |
| Incantation | *Teix-Semul* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | sphere (10) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 10d10 piercing (mean 55) |
| Injury by tier | T5: 10d10 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Warlock |

### Effect

Ferocious black teeth melt out of the void around a point within range and bite inward. Each creature within 10 feet of that point makes a Dexterity resistance check, taking 10d10 piercing damage on a failure or half on a success.

### Mechanism

The field opens thin seams in space around the target and drives hard tooth-shaped edges out of them from every side at once.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 (enemy) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 517 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Void teeth closing in, sphere 10 ft | `55 HP * 0.35 Pz/HP * (4*pi*(3.048 m)^2 = 116.7 m^2) / 0.7 m^2` | 3,210 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 3,210 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **3,402 Pz** (5,102.4 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.178 |
| Energy-equivalent tier T_E | 3.27 |
| Handling points | 0.00 |
| Grade score | -0.86 → L |

**Handling flags:** none.

**Assumptions:** Radius and dice are chosen; the text shows the teeth surrounding Leylin and leaving deep grooves on his shield.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Ivory Devourer (5-C-L-IDO) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Piercing | 8 | `0000000010001` |
| k4 Area | sphere (10) | 27 | `0000000110111` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Teix-Semul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Riteix-Semul* · T7: *Miteix-Semul* · T8: *Niteix-Semul* · T9: *Xyiteix-Semul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 4→1 | 2 |
| k4 Area | 0→9 1→10 2→11 4→0 5→1 | 5 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#7a9372`.

![[Ivory Devourer (5-C-L-IDO) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Piercing | 0.571 | 0.997 | `#00ffec` (529 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.932 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (10) | 0.750 | 0.969 | `#0017ff` (475 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.949 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.53. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·C·Piercing`; the k4 to k6 lines (sphere (10), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·C·Piercing` |
| Standard spectrometer detection range | 5.83 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Cold, Hopelessness, Movement and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2a 1B 1e 1F 1I 2j` (2x Beyond, Cold, Prodigious, Potential, Hopelessness, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 567 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (17.8% of it). |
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
| Affinity | [[Conjuration]] (C) |
| Function | [[Area Destruction]] |
| Element | [[Piercing Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Umbra Sting (3-C-L-USB)|Umbra Sting]] (3) · [[Void Devourer (5-P-L-VDI)|Void Devourer]] (5) · [[Explosive Cloudkill (6-C-L-EC)|Explosive Cloudkill]] (6) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5) · [[Chains of Dreams (5-E-L-CDA)|Chains of Dreams]] (5) · [[Corrosion (5-T-L-CRR)|Corrosion]] (5).


---

## Tactical Assessment

An encircling strike that ignores the facing of a shield or vehicle armour, used to catch a target who relies on frontal defences.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
