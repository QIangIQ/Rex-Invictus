---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/conjuration
  - source/wmw
aliases:
  - "2nd Tier Spell: Battle Chain"
  - "Battle Chain"
  - "2-C-L-BCT"
registry_id: 2-C-L-BCT
attribute_code: "2·Con·None·None·30 feet·Up to 1 minute"
incantation: "Heusinse"
tier: 2
school: Conjuration
affinity: C
grade: L
pz_total: 57.0
pz_quantum: 951.4
t_e: -0.81
updated: 2026-11-28
---

**Battle Chain** (`2-C-L-BCT`) is a 2nd Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **57.0 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E -0.81 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Conjuration]]
        - **Battle Chain** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-C-L-BCT` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Con·None·None·30 feet·Up to 1 minute` |
| Incantation | *Heusinse* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 30 feet |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | strength; on success: no effect |
| Practitioner lineages | Warlock, Wizard |

### Effect

A rune-covered black chain flies from the caster's chest and binds up to two creatures, holding them for at least 10 seconds. Each target makes a Strength save or is restrained.

### Mechanism

A runed chain wraps the targets and suppresses their spiritual force while it holds.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (Ernis) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 376 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. |
| Base working | [[Hold Person (2-E-L-HP)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Conjured rune chain | `10 kg x 3 Pz/kg` | 30.0 |
| [upkeep] holding two struggling Magi (about 100 W each) | `0.1333 Pz/s x 60 s` | 8.0 |
| Pattern cost | `0.01 × Q2 × (1 + 1.00)` | 19.0 |

| Quantity | Value |
|---|---|
| Effect energy | 30.0 Pz |
| Upkeep energy | 8.0 Pz (0.133 Pz/s) |
| **Total draw** | **57.0 Pz** (85.5 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.0599 |
| Energy-equivalent tier T_E | -0.81 |
| Handling points | 1.00 |
| Grade score | 0.00 → L |

**Handling flags:** concentration, multi target control, save or suck.

**Assumptions:** The 10-second minimum and two targets are from ch 376; chain mass, holding power and maximum duration chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Battle Chain (2-C-L-BCT) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 30 feet | 5 | `0000000001011` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Heusinse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Liheusinse* · T4: *Viheusinse* · T5: *Tiheusinse* · T6: *Riheusinse* · T7: *Miheusinse* · T8: *Niheusinse* · T9: *Xyiheusinse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 3→11 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#a8b93a`.

![[Battle Chain (2-C-L-BCT) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.997 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.889 | `#0074ff` (495 nm eq.) | source grid |
| Range | 30 feet | 0.294 | 0.996 | `#91ff00` (612 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 1.76. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·C·None`; the k4 to k6 lines (None, 30 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·C·None` |
| Standard spectrometer detection range | 0.76 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 96.7 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 9.5 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (6.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Negation and Counterspell]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Hold Person (2-E-L-HP)|Hold Person]] (base) · [[Hocada Beast (4-C-L-HB)|Hocada Beast]] (4) · [[Crimson Throne (4-E-L-CTI)|Crimson Throne]] (4) · [[Intimidating Gaze (4-E-L-IG)|Intimidating Gaze]] (4) · [[Misted Leap (2-C-L-ML)|Misted Leap]] (2) · [[Sentinel Slates (2-C-M-SST)|Sentinel Slates]] (2) · [[Cloud of Afterlife (1-C-M-CAO)|Cloud of Afterlife]] (1) · [[Flames of Rebirth (3-C-L-FR)|Flames of Rebirth]] (3).


---

## Tactical Assessment

Pins two enemy casters long enough for allies to finish them; it may be a guild artifact as much as a spell.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
