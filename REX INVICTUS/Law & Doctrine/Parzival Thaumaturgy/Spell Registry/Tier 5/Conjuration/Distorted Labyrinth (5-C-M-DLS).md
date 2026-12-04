---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/conjuration
  - source/wmw
aliases:
  - "5th Tier Spell: Distorted Labyrinth"
  - "Distorted Labyrinth"
  - "5-C-M-DLS"
registry_id: 5-C-M-DLS
attribute_code: "5·Con·None·cube (100)·120 feet·Up to 1 minute"
incantation: "Te’-Bimulse"
tier: 5
school: Conjuration
affinity: C
grade: M
pz_total: 2576.7
pz_quantum: 19109.4
t_e: 3.00
updated: 2026-11-28
---

**Distorted Labyrinth** (`5-C-M-DLS`) is a 5th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2,577 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 3.00 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Conjuration]]
        - **Distorted Labyrinth** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-C-M-DLS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Con·None·cube (100)·120 feet·Up to 1 minute` |
| Incantation | *Te’-Bimulse* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | cube (100) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | intellect; on success: negates |
| Practitioner lineages | Wizard, Warlock |

### Effect

Dreamforce surges into a shifting labyrinth that fills a 100-foot cube and encloses up to four creatures in it. Each makes an Intelligence resistance check; on a failure it is lost in the labyrinth and must repeat the check at the end of each turn to find its way out. The walls absorb up to 500 points of attack power per trapped creature.

### Mechanism

Dreamforce forms walls that keep moving and rearranging, so a trapped creature's sense of direction fails and its exits close as fast as it finds them.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 dream spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 711 |
| Source figures | range: area; cost: dreamforce; duration: short; other: Amplified by a dreamforce array |
| How it was derived or tested | Cast with array amplification; Leylin noted it lasts only while the borrowed dreamforce holds. |
| Base working | [[Maze (8-C-L-MAZ)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Labyrinth walls against four rank 4 breakout attempts | `4 * 500 degrees * 1 Pz/degree` | 2,000 |
| [upkeep] labyrinth volume (100 ft cube, 28,317 m^3) | `0.057 Pz/s * 60 s` | 3.4 |
| Pattern cost | `0.01 × Q5 × (1 + 2.00)` | 573 |

| Quantity | Value |
|---|---|
| Effect energy | 2,000 Pz |
| Upkeep energy | 3.4 Pz (0.057 Pz/s) |
| **Total draw** | **2,577 Pz** (3,865.1 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.135 |
| Energy-equivalent tier T_E | 3.00 |
| Handling points | 2.00 |
| Grade score | 1.00 → M |

**Handling flags:** concentration, fragile, multi target control, save or suck.

**Assumptions:** Size, wall capacity and duration are chosen; the text shows it enclosing a rank 4 governor and three Morning Stars, amplified by a dreamforce array, and lasting a short time.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Distorted Labyrinth (5-C-M-DLS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | cube (100) | 6 | `0000000001101` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Te’-Bimulse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Rite’-Bimulse* · T7: *Mite’-Bimulse* · T8: *Nite’-Bimulse* · T9: *Xyite’-Bimulse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 2→11 3→12 | 3 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#95b251`.

![[Distorted Labyrinth (5-C-M-DLS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.932 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.983 | `#0074ff` (495 nm eq.) | source grid |
| Area | cube (100) | 0.167 | 0.946 | `#ffb900` (650 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.949 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.41. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·C·None`; the k4 to k6 lines (cube (100), 120 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·C·None` |
| Standard spectrometer detection range | 5.08 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,912 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 429 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (13.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Maze (8-C-L-MAZ)|Maze]] (base) · [[Flames of Rebirth (3-C-L-FR)|Flames of Rebirth]] (3) · [[Permanency (5-T-L-PRM)|Permanency]] (5) · [[Annihilation (4-E-L-ANN)|Annihilation]] (4) · [[Phantom Hologram (4-I-L-PHA)|Phantom Hologram]] (4) · [[Activate Construct (7-T-L-ACT)|Activate Construct]] (7) · [[Extradimensional Summon (9-C-L-ES)|Extradimensional Summon]] (9).


---

## Tactical Assessment

A short holding action against a group of peers, enough to cover a retreat or extraction. It lasts only while the dreamforce feeding it holds out.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
