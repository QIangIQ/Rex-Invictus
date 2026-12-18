---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/conjuration
  - source/wmw
aliases:
  - "4th Tier Spell: Shadow Servant"
  - "Shadow Servant"
  - "4-C-L-SSW"
registry_id: 4-C-L-SSW
attribute_code: "4·Con·None·None·60 feet·1 hour"
incantation: "Vewyna"
tier: 4
school: Conjuration
affinity: C
grade: L
pz_total: 1820.8
pz_quantum: 7029.9
t_e: 2.65
updated: 2026-11-28
---

**Shadow Servant** (`4-C-L-SSW`) is a 4th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,821 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 2.65 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Conjuration]]
        - **Shadow Servant** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-C-L-SSW` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Con·None·None·60 feet·1 hour` |
| Incantation | *Vewyna* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | 1 hour |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Creates a servant of shadow with a set level of intelligence that obeys the caster and can handle tasks needing judgment.

### Mechanism

The field forms a body from shadow and writes a fixed reasoning capacity into it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | Shadow Weave exam spell (hardest question) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1079 |
| Source figures | success_rate: even licensed engineers struggle; other: servant needs a fixed amount of intelligence |
| How it was derived or tested | Exam scored by the central neural net. |
| Base working | [[Unseen Servant (1-C-M-US)]] |
| Consistency pass (2026-11-28) | Cost twice Unseen Servant three tiers lower. Brought to one step below the tier-scaled figure. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| shadow body | `20 kg semi-living matter x 10 Pz/kg, x 4.4 (consistency pass)` | 880 |
| [upkeep] autonomy | `0.05 Pz/s x 3600 s, x 4.4 (consistency pass)` | 792 |
| [upkeep] set intelligence | `0.005 Pz/s x 3600 s, x 4.4 (consistency pass)` | 79.2 |
| Pattern cost | `0.01 × Q4 × (1 + 0.00)` | 70.3 |

| Quantity | Value |
|---|---|
| Effect energy | 880 Pz |
| Upkeep energy | 871 Pz (0.242 Pz/s) |
| **Total draw** | **1,821 Pz** (2,731.2 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.259 |
| Energy-equivalent tier T_E | 2.65 |
| Handling points | 0.00 |
| Grade score | -0.68 → L |

**Handling flags:** none.

**Assumptions:** Body 20 kg, 1 hour. Mid-ranked Shadow Weave spell read as level 4.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadow Servant (4-C-L-SSW) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | 1 hour | 0 | `0000000000001` |

### Incantation

Spoken as **Vewyna** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivewyna* · T6: *Rivewyna* · T7: *Mivewyna* · T8: *Nivewyna* · T9: *Xyivewyna*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 | 1 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#7ca840`.

![[Shadow Servant (4-C-L-SSW) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.963 | `#ff8300` (662 nm eq.) | source grid |
| Duration | 1 hour | 0.053 | 0.941 | `#ff1c00` (684 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.982 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.26. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·C·None`; the k4 to k6 lines (None, 60 feet, 1 hour) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·C·None` |
| Standard spectrometer detection range | 4.27 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 877 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 303 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (25.9% of it). |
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
| Function | [[Summoning and Conjured Creatures]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Unseen Servant (1-C-M-US)|Unseen Servant]] (base) · [[Hocada Beast (4-C-L-HB)|Hocada Beast]] (4) · [[Sentinel Slates (2-C-M-SST)|Sentinel Slates]] (2) · [[Gaia's Cage (4-C-L-GSC)|Gaia's Cage]] (4) · [[Greater Entanglement (4-C-M-GE)|Greater Entanglement]] (4) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4) · [[Shadow Clone (2-I-M-SCA)|Shadow Clone]] (2) · [[Animate Rope (1-T-L-ARI)|Animate Rope]] (1).


---

## Tactical Assessment

A disposable aide for logistics or courier work; a strong caster's version can think for itself.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
