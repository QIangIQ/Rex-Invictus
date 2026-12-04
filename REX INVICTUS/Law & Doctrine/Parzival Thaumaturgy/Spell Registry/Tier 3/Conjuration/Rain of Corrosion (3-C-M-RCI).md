---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/conjuration
  - source/wmw
aliases:
  - "3rd Tier Spell: Rain of Corrosion"
  - "Rain of Corrosion"
  - "3-C-M-RCI"
registry_id: 3-C-M-RCI
attribute_code: "3·Con·Acid·cylinder (20)·120 feet·Up to 1 minute"
incantation: "Lecid-Xémulse"
tier: 3
school: Conjuration
affinity: C
grade: M
pz_total: 11392.3
pz_quantum: 2586.2
t_e: 4.48
updated: 2026-11-28
---

**Rain of Corrosion** (`3-C-M-RCI`) is a 3rd Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **11,392 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 4.48 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Conjuration]]
        - **Rain of Corrosion** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-C-M-RCI` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Con·Acid·cylinder (20)·120 feet·Up to 1 minute` |
| Incantation | *Lecid-Xémulse* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | cylinder (20) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 4d8 acid (mean 18) |
| Injury by tier | T3: 4d8 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard |

### Effect

Green droplets fall from the air over a 20-foot-radius, 40-foot-high area and burn deep holes where they land. The rain has no blind spot; Dexterity save each round for half.

### Mechanism

The field condenses acid droplets overhead and guides them toward targets, so cover from one direction does not help.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (Longbottom) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 372 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Observed only. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Acid damage over 20 ft radius, 40 ft high | `18 HP x 0.25 Pz/HP x 583.7 m^2 / 0.7 m^2 x 3 triggers` | 11,260 |
| Conjured acid droplets | `100 kg x 1 Pz/kg` | 100 |
| Pattern cost | `0.01 × Q3 × (1 + 0.25)` | 32.3 |

| Quantity | Value |
|---|---|
| Effect energy | 11,360 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **11,392 Pz** (17,088.5 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 4.41 |
| Energy-equivalent tier T_E | 4.48 |
| Handling points | 0.25 |
| Grade score | 0.99 → M |

**Handling flags:** concentration.

**Assumptions:** Dimensions, dice and 3 exposures chosen; observed once (ch 372).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Rain of Corrosion (3-C-M-RCI) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Acid | 0 | `0000000000001` |
| k4 Area | cylinder (20) | 18 | `0000000100101` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Lecid-Xémulse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilecid-Xémulse* · T5: *Tilecid-Xémulse* · T6: *Rilecid-Xémulse* · T7: *Milecid-Xémulse* · T8: *Nilecid-Xémulse* · T9: *Xyilecid-Xémulse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 | 1 |
| k4 Area | 0→9 2→11 5→1 | 3 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#98a93f`.

![[Rain of Corrosion (3-C-M-RCI) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Acid | 0.071 | 0.974 | `#ff3700` (679 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.985 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.929 | `#0074ff` (495 nm eq.) | source grid |
| Area | cylinder (20) | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.992 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.06. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·C·Acid`; the k4 to k6 lines (cylinder (20), 120 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·C·Acid` |
| Standard spectrometer detection range | 10.67 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Death, 2x Diminutive and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1b 1D 1E 1F 1j` (Beyond, Heat, Death, Diminutive, Potential, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1,899 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 4.41 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 3rd Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Area Destruction]] |
| Element | [[Acid Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3) · [[Whirlpool of Death (3-C-M-WD)|Whirlpool of Death]] (3) · [[Cloud of Afterlife (1-C-M-CAO)|Cloud of Afterlife]] (1) · [[Flaming Cloud of Afterlife (1-C-M-FCA)|Flaming Cloud of Afterlife]] (1) · [[Corrosion (5-T-L-CRR)|Corrosion]] (5) · [[Dragon's Breath (5-V-L-DSBG)|Dragon's Breath]] (5) · [[Shadow Domain (3-C-M-SDA)|Shadow Domain]] (3) · [[Toxic Bile (3-C-L-TBX)|Toxic Bile]] (3).


---

## Tactical Assessment

Attrition over a position; it eats through tarps, light roofing and summoned swarms.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
