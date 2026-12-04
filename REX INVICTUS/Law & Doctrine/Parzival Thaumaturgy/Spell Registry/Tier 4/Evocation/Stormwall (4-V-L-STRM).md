---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/evocation
  - source/wmw
aliases:
  - "4th Tier Spell: Stormwall"
  - "Stormwall"
  - "4-V-L-STRM"
registry_id: 4-V-L-STRM
attribute_code: "4·Evo·Slashing·line (60)·120 feet·Up to 1 minute"
incantation: "Vusih-Lemulse"
tier: 4
school: Evocation
affinity: V
grade: L
pz_total: 5396.0
pz_quantum: 7029.9
t_e: 3.74
updated: 2026-11-28
---

**Stormwall** (`4-V-L-STRM`) is a 4th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **5,396 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 3.74 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Evocation]]
        - **Stormwall** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-V-L-STRM` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Evo·Slashing·line (60)·120 feet·Up to 1 minute` |
| Incantation | *Vusih-Lemulse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | line (60) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: a short black staff used as a focus |
| Ritual | no |
| Injury | 6d8 slashing (mean 27) |
| Injury by tier | T4: 6d8 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A pale green whirlwind rises as a wall of blade-sharp wind 60 feet long and 20 feet high and rushes toward the target, moving up to 30 feet each round. Creatures it passes through make a Dexterity resistance check, taking 6d8 slashing damage on a failure or half on a success.

### Mechanism

The field spins air into a dense sheet with knife-edged shear bands and drives the sheet forward as a moving barricade, so it both blocks and cuts.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 487 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |
| Base working | [[Wind Wall (3-V-L-WWN)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Bladed wind wall, line 60 ft by 20 ft | `27 HP * 0.4 Pz/HP * (2*18.288 m*6.096 m = 223.0 m^2) / 0.7 m^2` | 3,440 |
| Kinetic energy of the wall's air mass (about 204 kg at 50 m/s) | `0.5 * 204 kg * (50 m/s)^2 / 1500` | 170 |
| [upkeep] re-energising the moving wind sheet | `28.3 Pz/s * 60 s (170 Pz per 6 s round)` | 1,698 |
| Pattern cost | `0.01 × Q4 × (1 + 0.25)` | 87.9 |

| Quantity | Value |
|---|---|
| Effect energy | 3,610 Pz |
| Upkeep energy | 1,698 Pz (28.3 Pz/s) |
| **Total draw** | **5,396 Pz** (8,094.0 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.768 |
| Energy-equivalent tier T_E | 3.74 |
| Handling points | 0.25 |
| Grade score | 0.12 → L |

**Handling flags:** concentration.

**Assumptions:** Wall size, dice, wind speed and upkeep are chosen; the text shows it growing into a hurricane that held its own against Shadowflame Plague.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Stormwall (4-V-L-STRM) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Slashing | 12 | `0000000011001` |
| k4 Area | line (60) | 25 | `0000000110011` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Vusih-Lemulse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivusih-Lemulse* · T6: *Rivusih-Lemulse* · T7: *Mivusih-Lemulse* · T8: *Nivusih-Lemulse* · T9: *Xyivusih-Lemulse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 3→0 4→1 | 3 |
| k4 Area | 0→9 1→10 4→0 5→1 | 4 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#3e9e94`.

![[Stormwall (4-V-L-STRM) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| Damage | Slashing | 0.857 | 0.901 | `#7b00ff` (443 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.960 | `#0074ff` (495 nm eq.) | source grid |
| Area | line (60) | 0.694 | 0.958 | `#0069ff` (492 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.975 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.73. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·V·Slashing`; the k4 to k6 lines (line (60), 120 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·V·Slashing` |
| Standard spectrometer detection range | 7.35 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 1,043 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Cold, Rigidity, 2x Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2f 1H 3j` (2x Energy, Rigidity, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 899 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (76.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Walls and Barriers]], [[Area Destruction]] |
| Element | [[Slashing Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Wind Wall (3-V-L-WWN)|Wind Wall]] (base) · [[Icy Blades (4-V-L-IB)|Icy Blades]] (4) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4) · [[Death's Blade (4-P-M-DSB)|Death's Blade]] (4) · [[Iceberg Torrent (4-V-L-ITE)|Iceberg Torrent]] (4) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Storm (4-V-L-STRR)|Storm]] (4).


---

## Tactical Assessment

A mobile wall that pushes infantry and light drones out of a corridor and shreds exposed troops. It also screens the caster against projectiles while advancing.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
