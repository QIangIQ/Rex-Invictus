---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/conjuration
  - source/wmw
aliases:
  - "3rd Tier Spell: Toxic Bile"
  - "Toxic Bile"
  - "3-C-L-TBX"
registry_id: 3-C-L-TBX
attribute_code: "3·Con·Poison·sphere (60)·Self·Up to 1 minute"
incantation: "Lenis-Siporse"
tier: 3
school: Conjuration
affinity: C
grade: L
pz_total: 1002.3
pz_quantum: 2586.2
t_e: 2.05
updated: 2026-11-28
---

**Toxic Bile** (`3-C-L-TBX`) is a 3rd Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,002 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 2.05 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Conjuration]]
        - **Toxic Bile** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-C-L-TBX` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Con·Poison·sphere (60)·Self·Up to 1 minute` |
| Incantation | *Lenis-Siporse* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | Self |
| Area | sphere (60) |
| Duration | Up to 1 minute (concentration) |
| Components | somatic (glyph kata) |
| Ritual | no |
| Injury | 6d6 poison (mean 21) |
| Injury by tier | T3: 6d6 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Warlock |

### Effect

Kemoyin poison seeps from every pore and spreads with no energy flicker, scent or colour, rotting living things around the caster. Creatures within 60 feet make a Constitution save each round, taking half on a success; the poison does not spare allies.

### Mechanism

The modified gallbladder produces a serpent toxin that the field disperses as an invisible aerosol, and wards keyed to energy do not register it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 innate (Kemoyin's Pupil level 2) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 266, 267, 268, 284, 311, 333, 345, 357, 382, 445, 448, 486 |
| Source figures | cost: 10 spiritual force, 10 magic power; other: no energy fluctuation, scent or colour; hits allies too |
| How it was derived or tested | Chip converted the new innate spell into numbers right after the rank 2 breakthrough. Tower benchmark showed it crossed into rank 3; it was also the base for a neural poison (ch 357). |
| Base working | [[Cloudkill (5-C-L-CLD)]] |
| Consistency pass (2026-11-28) | Stated cost is 10 spiritual force (1,000 Pz), but the model charged 18,900 Pz for a 60 ft sphere at three exposures, twice a rank 2 Magus's whole reservoir. Scaled to the stated cost. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Poison damage over 60 ft sphere | `21 HP x 0.05 Pz/HP x 4202.8 m^2 / 0.7 m^2 x 3 triggers, x 0.0513 (consistency pass)` | 970 |
| Secreted toxin | `1 kg x 1 Pz/kg, x 0.0513 (consistency pass)` | 0.0513 |
| Pattern cost | `0.01 × Q3 × (1 + 0.25)` | 32.3 |

| Quantity | Value |
|---|---|
| Effect energy | 970 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1,002 Pz** (1,503.5 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.388 |
| Energy-equivalent tier T_E | 2.05 |
| Handling points | 0.25 |
| Grade score | -0.22 → L |

**Handling flags:** concentration.

**Assumptions:** Radius and dice chosen for the base rank 2 form; cost 10 spiritual force (ch 266). The later 200-degree rating and half-km reach (ch 268, 448) are the augmented form.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Toxic Bile (3-C-L-TBX) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Poison | 9 | `0000000010011` |
| k4 Area | sphere (60) | 35 | `0000001000111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Lenis-Siporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilenis-Siporse* · T5: *Tilenis-Siporse* · T6: *Rilenis-Siporse* · T7: *Milenis-Siporse* · T8: *Nilenis-Siporse* · T9: *Xyilenis-Siporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 4→1 | 3 |
| k4 Area | 0→9 1→10 2→11 6→2 | 4 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6a84a0`.

![[Toxic Bile (3-C-L-TBX) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Poison | 0.643 | 0.943 | `#00afff` (507 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.985 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.929 | `#0074ff` (495 nm eq.) | source grid |
| Area | sphere (60) | 0.972 | 0.798 | `#ff00e5` (408 nm eq.) | source grid |
| Range | Self | 0.706 | 0.921 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.00. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·C·Poison`; the k4 to k6 lines (sphere (60), Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·C·Poison` |
| Standard spectrometer detection range | 3.17 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Within, Cold, Death, Diminutive and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1B 1D 1F 1j` (Cold, Death, Potential, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 167 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (38.8% of it). |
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
| Element | [[Poison Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Cloudkill (5-C-L-CLD)|Cloudkill]] (base) · [[Explosive Cloudkill (6-C-L-EC)|Explosive Cloudkill]] (6) · [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3) · [[Rain of Corrosion (3-C-M-RCI)|Rain of Corrosion]] (3) · [[Shadow Domain (3-C-M-SDA)|Shadow Domain]] (3) · [[Umbra Sting (3-C-L-USB)|Umbra Sting]] (3) · [[Whirlpool of Death (3-C-M-WD)|Whirlpool of Death]] (3) · [[Cloud of Afterlife (1-C-M-CAO)|Cloud of Afterlife]] (1) · [[Flaming Cloud of Afterlife (1-C-M-FCA)|Flaming Cloud of Afterlife]] (1).


---

## Tactical Assessment

Area denial that sensors cannot see; it wiped out a fortified headquarters and suits sieges against bases relying on energy wards.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
