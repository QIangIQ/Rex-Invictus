---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/conjuration
  - source/wmw
aliases:
  - "4th Tier Spell: Greater Entanglement"
  - "Greater Entanglement"
  - "4-C-M-GE"
registry_id: 4-C-M-GE
attribute_code: "4·Con·None·sphere (40)·90 feet·Up to 1 minute"
incantation: "Ve’-Soeylarse"
tier: 4
school: Conjuration
affinity: C
grade: M
pz_total: 5671.3
pz_quantum: 7029.9
t_e: 3.79
updated: 2026-11-28
---

**Greater Entanglement** (`4-C-M-GE`) is a 4th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **5,671 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 3.79 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Conjuration]]
        - **Greater Entanglement** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-C-M-GE` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Con·None·sphere (40)·90 feet·Up to 1 minute` |
| Incantation | *Ve’-Soeylarse* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 90 feet |
| Area | sphere (40) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | strength; on success: no effect |
| Practitioner lineages | Wizard, Sorcerer, Druid |

### Effect

Plants surge up in a 40-foot radius and bind every creature there. A creature that fails a Strength resistance check is restrained until it breaks free.

### Mechanism

The field forces rapid growth in existing roots and vines and drives them to wrap and hold anything inside the area.

### Magus World record

| Field | Value |
|---|---|
| Source rank | World of Gods (Weave) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 899 |
| Source figures | no figures given |
| How it was derived or tested | No measurement. |
| Base working | [[Entangle (1-C-M-ENT)]] |
| Consistency pass (2026-11-28) | Cost about the same as Entangle three tiers lower. Brought to one step below the tier-scaled Entangle figure. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| plant growth | `80 kg living matter x 10 Pz/kg, x 6.84 (consistency pass)` | 5,469 |
| restraint work | `6 targets x 3 rounds x 2000 N x 0.3 m / 1500, x 6.84 (consistency pass)` | 49.2 |
| [upkeep] control of bound targets | `0.005 Pz/s x 6 x 60 s, x 6.84 (consistency pass)` | 12.3 |
| Pattern cost | `0.01 × Q4 × (1 + 1.00)` | 141 |

| Quantity | Value |
|---|---|
| Effect energy | 5,518 Pz |
| Upkeep energy | 12.3 Pz (0.205 Pz/s) |
| **Total draw** | **5,671 Pz** (8,507.0 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.807 |
| Energy-equivalent tier T_E | 3.79 |
| Handling points | 1.00 |
| Grade score | 0.89 → M |

**Handling flags:** concentration, multi target control, save or suck.

**Assumptions:** No figures given. Level 4 and a 40-foot radius chosen as a step above Entangle; 6 targets and 80 kg of new growth assumed.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Greater Entanglement (4-C-M-GE) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | sphere (40) | 33 | `0000001000011` |
| k5 Range | 90 feet | 11 | `0000000010111` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Ve’-Soeylarse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tive’-Soeylarse* · T6: *Rive’-Soeylarse* · T7: *Mive’-Soeylarse* · T8: *Nive’-Soeylarse* · T9: *Xyive’-Soeylarse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 6→2 | 3 |
| k5 Range | 0→8 1→9 2→10 4→12 | 4 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#588996`.

![[Greater Entanglement (4-C-M-GE) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.963 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.960 | `#0074ff` (495 nm eq.) | source grid |
| Area | sphere (40) | 0.917 | 0.875 | `#cc00ff` (425 nm eq.) | source grid |
| Range | 90 feet | 0.647 | 0.970 | `#00aaff` (506 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.75. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·C·None`; the k4 to k6 lines (sphere (40), 90 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·C·None` |
| Standard spectrometer detection range | 7.53 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 705 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 945 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (80.7% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Terrain and Matter Shaping]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Entangle (1-C-M-ENT)|Entangle]] (base) · [[Soul Web (5-T-L-SWU)|Soul Web]] (5) · [[Summon Metal (1-C-L-SM)|Summon Metal]] (1) · [[Gaia's Cage (4-C-L-GSC)|Gaia's Cage]] (4) · [[Hocada Beast (4-C-L-HB)|Hocada Beast]] (4) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4) · [[Shadow Servant (4-C-L-SSW)|Shadow Servant]] (4).


---

## Tactical Assessment

Pins an infantry assault in the open for follow-up fire; useless against armour that can drive through vegetation.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
