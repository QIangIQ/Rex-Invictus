---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/transmutation
  - source/wmw
aliases:
  - "5th Tier Spell: Kemoyin Serpent Transformation"
  - "Kemoyin Serpent Transformation"
  - "5-T-M-KST"
registry_id: 5-T-M-KST
attribute_code: "5·Tra·Bludgeoning·sphere (60)·Self·10 minutes"
incantation: "Tiedeg-Sipors"
tier: 5
school: Transmutation
affinity: T
grade: M
pz_total: 26286.6
pz_quantum: 19109.4
t_e: 5.32
updated: 2026-11-28
---

**Kemoyin Serpent Transformation** (`5-T-M-KST`) is a 5th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **26,287 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 5.32 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Transmutation]]
        - **Kemoyin Serpent Transformation** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-T-M-KST` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Tra·Bludgeoning·sphere (60)·Self·10 minutes` |
| Incantation | *Tiedeg-Sipors* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | Self |
| Area | sphere (60) |
| Duration | 10 minutes |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 10d10 bludgeoning (mean 55) |
| Injury by tier | T5: 10d10 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Warlock |

### Effect

The Warlock fuses five bloodline innate spells and becomes a Giant Kemoyin Serpent thousands to tens of thousands of metres long. Its body crushes formations and buildings (10d10 bludgeoning), its gaze can petrify and terrify, and its toxic bile poisons everything within 60 feet; creatures make a Constitution resistance check against the bile, taking half on a success.

### Mechanism

The bloodline projects the ancestral serpent around the Warlock as a field body of enormous length and low density, anchored on the Warlock's own transformed flesh; the stacked innate spells give it scales, gaze and venom.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 Morning Star Arcane Art (from four innate spells, rank 4 innate Bloodline Metamorphosis) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 530, 561, 577, 610, 626, 645, 649 |
| Source figures | other: combines Kemoyin's Scales, Eye of Petrification, Toxic Bile, Intimidating Gaze, Bloodline Metamorphosis |
| How it was derived or tested | The fourth rune was carved with the chip's atomic microscope during the Morning Star breakthrough (ch 503). Shown as a combinatorial build: the Arcane Art is the stated sum of five named innate spells from ranks 1 to 4, and its power scales with point mass and bloodline purity. |
| Base working | [[Shapechange (9-T-L-SHP)]] |
| Consistency pass (2026-11-28) | Drew 92% of a rank 4 Magus's reservoir for one transformation that the source holds through a long fight. Capped at half the Tier 5 reservoir. Shapechange is a loose base four tiers up. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Re-patterning the caster's own body | `10 Pz/kg * 80 kg, x 0.542 (consistency pass)` | 433 |
| Crushing sweep of the field body (effective 200 t at 20 m/s) | `0.5 * 2e5 kg * (20 m/s)^2 / 1500, x 0.542 (consistency pass)` | 14,442 |
| Kemoyin's Scales on the giant body, ward about 1000 degrees | `1000 degrees * 1 Pz/degree, x 0.542 (consistency pass)` | 542 |
| Toxic Bile, sphere 60 ft | `55 HP * 0.05 Pz/HP * (4*pi*(18.288 m)^2 = 4202.8 m^2) / 0.7 m^2, x 0.542 (consistency pass)` | 8,942 |
| Intimidating Gaze and Eyes of Petrification, 10 targets | `0.005 Pz/s * 10 * 600 s, x 0.542 (consistency pass)` | 16.2 |
| [upkeep] holding the giant serpent body | `5 Pz/s * 600 s, x 0.542 (consistency pass)` | 1,625 |
| Pattern cost | `0.01 × Q5 × (1 + 0.50)` | 287 |

| Quantity | Value |
|---|---|
| Effect energy | 24,375 Pz |
| Upkeep energy | 1,625 Pz (2.7 Pz/s) |
| **Total draw** | **26,287 Pz** (39,430.0 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 1.38 |
| Energy-equivalent tier T_E | 5.32 |
| Handling points | 0.50 |
| Grade score | 0.66 → M |

**Handling flags:** multi target control.

**Assumptions:** The tens of thousands of metres are treated as a field body of low density, since solid flesh at that size would cost on the order of 1e11 Pz. Effective strike mass, bile dice, duration and upkeep are chosen. Power scales with point mass and bloodline purity in the source.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Kemoyin Serpent Transformation (5-T-M-KST) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | Bludgeoning | 1 | `0000000000011` |
| k4 Area | sphere (60) | 35 | `0000001000111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 10 minutes | 4 | `0000000001001` |

### Incantation

Spoken as **Tiedeg-Sipors** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritiedeg-Sipors* · T7: *Mitiedeg-Sipors* · T8: *Nitiedeg-Sipors* · T9: *Xyitiedeg-Sipors*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 | 2 |
| k4 Area | 0→9 1→10 2→11 6→2 | 4 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 3→10 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8a8091`.

![[Kemoyin Serpent Transformation (5-T-M-KST) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Bludgeoning | 0.143 | 0.938 | `#ff9900` (657 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.932 | `#9600ff` (438 nm eq.) | source grid |
| Duration | 10 minutes | 0.263 | 0.972 | `#bdff00` (621 nm eq.) | source grid |
| Area | sphere (60) | 0.972 | 0.894 | `#ff00e5` (408 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.42. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·T·Bludgeoning`; the k4 to k6 lines (sphere (60), Self, 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·T·Bludgeoning` |
| Standard spectrometer detection range | 16.21 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 2,236 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Within, Rigidity, 2x Movement and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1d 1h 3j` (Within, Life, Flexibility, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 4,381 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.38 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 5th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Area Destruction]] |
| Element | [[Bludgeoning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Shapechange (9-T-L-SHP)|Shapechange]] (base) · [[Storm (4-V-L-STRR)|Storm]] (4) · [[Corrosion (5-T-L-CRR)|Corrosion]] (5) · [[Shadow Domain (3-C-M-SDA)|Shadow Domain]] (3) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5).


---

## Tactical Assessment

A siege form for breaking fortified positions and formation-protected bases; its size makes it an obvious target for orbital or strategic fire, so it is used to end a fight quickly.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
