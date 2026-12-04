---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/conjuration
  - source/wmw
aliases:
  - "3rd Tier Spell: Shadow Domain"
  - "Shadow Domain"
  - "3-C-M-SDA"
registry_id: 3-C-M-SDA
attribute_code: "3·Con·Bludgeoning·cylinder (20)·Self·Up to 10 minutes"
incantation: "Ledeg-Xéporly"
tier: 3
school: Conjuration
affinity: C
grade: M
pz_total: 4890.1
pz_quantum: 2586.2
t_e: 3.64
updated: 2026-11-28
---

**Shadow Domain** (`3-C-M-SDA`) is a 3rd Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **4,890 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 3.64 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Conjuration]]
        - **Shadow Domain** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-C-M-SDA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Con·Bludgeoning·cylinder (20)·Self·Up to 10 minutes` |
| Incantation | *Ledeg-Xéporly* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | Self |
| Area | cylinder (20) |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 3d6 bludgeoning (mean 10.5) |
| Injury by tier | T3: 3d6 |
| Resistance check | strength; on success: no effect |
| Practitioner lineages | Warlock |

### Effect

Countless shadow tentacles spread from the caster's shadow and blot out the light over the area while the caster dissolves into a shadow figure that can reappear anywhere in it. Creatures in the 20-foot radius make a Strength save each round or take damage and are restrained.

### Mechanism

Shadow energy roots outward like plant growth, forming grasping filaments and a light-proof canopy; the caster's body is carried inside the shadow medium.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 era (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 218, 222, 246, 263, 284 |
| Source figures | No figures given in the text. |
| How it was derived or tested | No measurement given. |
| Base working | [[Black Tentacles (4-C-L-BT)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Bludgeoning damage over 20 ft radius, 10 ft high | `10.5 HP x 0.46 Pz/HP x 233.5 m^2 / 0.7 m^2 x 3 triggers` | 4,833 |
| Shadow jumps inside the domain | `0.01 x 80 kg x 15 x 6 m / 1500 x 10` | 0.48 |
| [upkeep] opaque shadow canopy | `0.01894 Pz/s x 600 s (about 9,470 m^3)` | 11.4 |
| Pattern cost | `0.01 × Q3 × (1 + 0.75)` | 45.3 |

| Quantity | Value |
|---|---|
| Effect energy | 4,833 Pz |
| Upkeep energy | 11.4 Pz (0.0189 Pz/s) |
| **Total draw** | **4,890 Pz** (7,335.1 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 1.89 |
| Energy-equivalent tier T_E | 3.64 |
| Handling points | 0.75 |
| Grade score | 1.07 → M |

**Handling flags:** concentration, multi target control.

**Assumptions:** Radius, damage dice and 3 exposures chosen; ch 246 shows several minutes' duration. Tier follows the rank 2 listing though first use is at rank 1.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadow Domain (3-C-M-SDA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Bludgeoning | 1 | `0000000000011` |
| k4 Area | cylinder (20) | 18 | `0000000100101` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Ledeg-Xéporly** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Viledeg-Xéporly* · T5: *Tiledeg-Xéporly* · T6: *Riledeg-Xéporly* · T7: *Miledeg-Xéporly* · T8: *Niledeg-Xéporly* · T9: *Xyiledeg-Xéporly*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 | 2 |
| k4 Area | 0→9 2→11 5→1 | 3 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#749667`.

![[Shadow Domain (3-C-M-SDA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Bludgeoning | 0.143 | 0.988 | `#ff9900` (657 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.985 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.887 | `#1e00ff` (463 nm eq.) | source grid |
| Area | cylinder (20) | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| Range | Self | 0.706 | 0.921 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.69. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·C·Bludgeoning`; the k4 to k6 lines (cylinder (20), Self, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·C·Bludgeoning` |
| Standard spectrometer detection range | 6.99 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 261 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Within, Rigidity, 2x Movement and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1e 1F 1H 3j` (Prodigious, Potential, Rigidity, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 815 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.89 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 3rd Tier pattern; a degraded pattern falls back to the quantum. |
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
| Element | [[Bludgeoning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Black Tentacles (4-C-L-BT)|Black Tentacles]] (base) · [[Storm (4-V-L-STRR)|Storm]] (4) · [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3) · [[Kemoyin Serpent Transformation (5-T-M-KST)|Kemoyin Serpent Transformation]] (5) · [[Rain of Corrosion (3-C-M-RCI)|Rain of Corrosion]] (3) · [[Toxic Bile (3-C-L-TBX)|Toxic Bile]] (3) · [[Umbra Sting (3-C-L-USB)|Umbra Sting]] (3).


---

## Tactical Assessment

A blackout and kill zone for rooms and street corners; light-based detection fails inside it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
