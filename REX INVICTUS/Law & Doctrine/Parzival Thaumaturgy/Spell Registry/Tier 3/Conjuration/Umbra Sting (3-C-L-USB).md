---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/conjuration
  - source/wmw
aliases:
  - "3rd Tier Spell: Umbra Sting"
  - "Umbra Sting"
  - "3-C-L-USB"
registry_id: 3-C-L-USB
attribute_code: "3·Con·Piercing·cylinder (10)·120 feet·Instantaneous"
incantation: "Leix-Xemul"
tier: 3
school: Conjuration
affinity: C
grade: L
pz_total: 1648.2
pz_quantum: 2586.2
t_e: 2.55
updated: 2026-11-28
---

**Umbra Sting** (`3-C-L-USB`) is a 3rd Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,648 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 2.55 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Conjuration]]
        - **Umbra Sting** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-C-L-USB` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Con·Piercing·cylinder (10)·120 feet·Instantaneous` |
| Incantation | *Leix-Xemul* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | cylinder (10) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 6d6 piercing (mean 21) |
| Injury by tier | T3: 6d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Black thorns appear in the air and fall in a torrential rain over a 10-foot-radius, 20-foot-high cylinder centred on a point within range. Each creature there makes a Dexterity resistance check, taking 6d6 piercing damage on a failure or half on a success.

### Mechanism

The field condenses darkness particles into hard black spikes above the target and drives them downward together. The spikes are brittle and snap on dense armour.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2-3 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 476 |
| Source figures | no figures given |
| How it was derived or tested | Observed only; thorns snapped on Kemoyin's Scales. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Thorn rain, cylinder 10 ft radius, 20 ft high | `21 HP * 0.35 Pz/HP * (2*pi*3.048*6.096 + pi*3.048^2 m^2 = 145.9 m^2) / 0.7 m^2` | 1,532 |
| Conjured darkness thorns (about 30 kg) | `3 Pz/kg * 30 kg` | 90.0 |
| Pattern cost | `0.01 × Q3 × (1 + 0.00)` | 25.9 |

| Quantity | Value |
|---|---|
| Effect energy | 1,622 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,648 Pz** (2,472.2 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.637 |
| Energy-equivalent tier T_E | 2.55 |
| Handling points | 0.00 |
| Grade score | -0.23 → L |

**Handling flags:** none.

**Assumptions:** Tier taken at rank 2 (Tier 3) from the stated rank 2 to 3 range. Area, dice and thorn mass are chosen; the text only describes the rain of spikes and that it failed against scales.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Umbra Sting (3-C-L-USB) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Piercing | 8 | `0000000010001` |
| k4 Area | cylinder (10) | 17 | `0000000100011` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Leix-Xemul** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vileix-Xemul* · T5: *Tileix-Xemul* · T6: *Rileix-Xemul* · T7: *Mileix-Xemul* · T8: *Nileix-Xemul* · T9: *Xyileix-Xemul*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 4→1 | 2 |
| k4 Area | 0→9 1→10 5→1 | 3 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#96b73d`.

![[Umbra Sting (3-C-L-USB) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Piercing | 0.571 | 0.964 | `#00ffec` (529 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.985 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.956 | `#ff0028` (700 nm eq.) | source grid |
| Area | cylinder (10) | 0.472 | 0.985 | `#00ff60` (558 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.992 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.22. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·C·Piercing`; the k4 to k6 lines (cylinder (10), 120 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·C·Piercing` |
| Standard spectrometer detection range | 4.06 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Cold, Hopelessness, Movement and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2a 1B 1e 1F 1I 2j` (2x Beyond, Cold, Prodigious, Potential, Hopelessness, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 275 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (63.7% of it). |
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
| Element | [[Piercing Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Ivory Devourer (5-C-L-IDO)|Ivory Devourer]] (5) · [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3) · [[Rain of Corrosion (3-C-M-RCI)|Rain of Corrosion]] (3) · [[Shadow Domain (3-C-M-SDA)|Shadow Domain]] (3) · [[Toxic Bile (3-C-L-TBX)|Toxic Bile]] (3) · [[Whirlpool of Death (3-C-M-WD)|Whirlpool of Death]] (3) · [[Cloud of Afterlife (1-C-M-CAO)|Cloud of Afterlife]] (1) · [[Flaming Cloud of Afterlife (1-C-M-FCA)|Flaming Cloud of Afterlife]] (1).


---

## Tactical Assessment

A suppression barrage against unarmoured infantry in the open. Hardened armour, power armour or demigod hide shrugs it off, as the source shows when it snapped on serpent scales.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
