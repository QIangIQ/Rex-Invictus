---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-1
  - spell/conjuration
  - source/wmw
aliases:
  - "1st Tier Spell: Flaming Cloud of Afterlife"
  - "Flaming Cloud of Afterlife"
  - "1-C-M-FCA"
registry_id: 1-C-M-FCA
attribute_code: "1·Con·Acid·sphere (20)·60 feet·Up to 1 minute"
incantation: "Secid-Sowynse"
tier: 1
school: Conjuration
affinity: C
grade: M
pz_total: 485.2
pz_quantum: 350.0
t_e: 1.33
updated: 2026-11-28
---

**Flaming Cloud of Afterlife** (`1-C-M-FCA`) is a 1st Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **485 Pz** against a slot quantum of 350 Pz, which puts its energy-equivalent tier at T_E 1.33 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 1 Workings]]
      - [[Conjuration]]
        - **Flaming Cloud of Afterlife** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `1-C-M-FCA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `1·Con·Acid·sphere (20)·60 feet·Up to 1 minute` |
| Incantation | *Secid-Sowynse* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 1st Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | sphere (20) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: potions and ingredients planted in the field, consumed |
| Ritual | no |
| Injury | 2d6 acid (mean 7) |
| Injury by tier | T1: 2d6 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Wizard, Warlock |

### Effect

A modified corrosive cloud fills a 20-foot-radius sphere and cuts sight to about 3 metres. Its particles conduct lightning, so a lightning user who discharges inside it is harmed by their own power; Constitution save for half.

### Mechanism

The base corrosive aerosol is laced with conductive particles, so electrical discharges inside the cloud spread through it and back onto their source.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 0 (modified) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 94 |
| Source figures | other: visibility drops to 3 m radius |
| How it was derived or tested | Chip calculated in real time where to plant potions and ingredients in the field during a stalling conversation. |
| Base working | [[Cloudkill (5-C-L-CLD)]] |
| Consistency pass (2026-11-28) | Same spell as Cloud of Afterlife with conductive particles added, so it takes the same 5 spiritual force (500 Pz) ceiling. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Acid damage over 20 ft sphere | `7 HP x 0.25 Pz/HP x 467.0 m^2 / 0.7 m^2 x 3 triggers, x 0.137 (consistency pass)` | 480 |
| Seeding lightning-conductive particles | `1 kg x 1 Pz/kg, x 0.137 (consistency pass)` | 0.137 |
| Pattern cost | `0.01 × Q1 × (1 + 0.50)` | 5.2 |

| Quantity | Value |
|---|---|
| Effect energy | 480 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **485 Pz** (727.9 kJ) |
| Slot quantum Q1 | 350 Pz |
| Field gain (draw / quantum) | 1.39 |
| Energy-equivalent tier T_E | 1.33 |
| Handling points | 0.50 |
| Grade score | 0.66 → M |

**Handling flags:** concentration, consumed material.

**Assumptions:** Radius, damage and duration chosen as for the base cloud; the 3 m visibility is from ch 94. The temperature rise in that scene is not modelled.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Flaming Cloud of Afterlife (1-C-M-FCA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 1 | 1 | `0000000000011` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Acid | 0 | `0000000000001` |
| k4 Area | sphere (20) | 30 | `0000000111101` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Secid-Sowynse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T2: *Hisecid-Sowynse* · T3: *Lisecid-Sowynse* · T4: *Visecid-Sowynse* · T5: *Tisecid-Sowynse* · T6: *Risecid-Sowynse* · T7: *Misecid-Sowynse* · T8: *Nisecid-Sowynse* · T9: *Xyisecid-Sowynse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 | 2 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 | 1 |
| k4 Area | 0→9 2→11 3→12 4→0 5→1 | 5 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#976d73`.

![[Flaming Cloud of Afterlife (1-C-M-FCA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 1 | 0.100 | 1.000 | `#ff5d00` (670 nm eq.) | source grid |
| Damage | Acid | 0.071 | 1.000 | `#ff3700` (679 nm eq.) | source grid |
| School | Conjuration | 0.125 | 1.000 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.843 | `#0074ff` (495 nm eq.) | source grid |
| Area | sphere (20) | 0.833 | 0.764 | `#5a00ff` (450 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.888 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.69. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `1·C·Acid`; the k4 to k6 lines (sphere (20), 60 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `1·C·Acid` |
| Standard spectrometer detection range | 2.20 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 17.5 Pz (0.05 × Q1) |
| Counter drawn cold (all six layers) | 35.0 Pz (0.10 × Q1) |
| Unravel after completion | 35.0 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Death, 2x Diminutive and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 1D 1E 1F 1j` (Beyond, Heat, Death, Diminutive, Potential, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 80.9 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.39 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 1st Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 1st Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 1 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Area Destruction]] |
| Element | [[Acid Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Cloudkill (5-C-L-CLD)|Cloudkill]] (base) · [[Cloud of Afterlife (1-C-M-CAO)|Cloud of Afterlife]] (1) · [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3) · [[Rain of Corrosion (3-C-M-RCI)|Rain of Corrosion]] (3) · [[Whirlpool of Death (3-C-M-WD)|Whirlpool of Death]] (3) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Corrosion (5-T-L-CRR)|Corrosion]] (5).


---

## Tactical Assessment

A counter to electrical attackers and to any foe relying on arc or directed-energy weapons inside a confined space.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 1 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
