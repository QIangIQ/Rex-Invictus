---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/illusion
  - source/wmw
aliases:
  - "4th Tier Spell: Phantom Hologram"
  - "Phantom Hologram"
  - "4-I-L-PHA"
registry_id: 4-I-L-PHA
attribute_code: "4·Ill·None·cube (40)·120 feet·Up to 1 minute"
incantation: "Vai’-Boemulse"
tier: 4
school: Illusion
affinity: I
grade: L
pz_total: 177.3
pz_quantum: 7029.9
t_e: 0.32
updated: 2026-11-28
---

**Phantom Hologram** (`4-I-L-PHA`) is a 4th Tier working of the [[Illusion]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **177 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 0.32 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Illusion]]
        - **Phantom Hologram** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-I-L-PHA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Ill·None·cube (40)·120 feet·Up to 1 minute` |
| Incantation | *Vai’-Boemulse* |
| Affinity | I (Illusion) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Illusion]] |
| Casting time | 1 action |
| Range | 120 feet |
| Area | cube (40) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Resistance check | will; on success: negates |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Several phantoms of gigantic creatures appear around one creature within range and close on it with open jaws. The target makes a Wisdom resistance check; on a failure it believes itself caught and cannot move away from the phantoms until it succeeds on a repeat check at the end of its turn.

### Mechanism

The field projects coherent light and sound shaped as huge predators around a single target and pairs it with a weak enchantment that persuades the target the jaws are real, so the target holds still to avoid them.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 449 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |
| Base working | [[Major Image (3-I-L-MIJ)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Illusory creature images over a 40-foot cube (1812 m^3) | `0.002 Pz/s per 1000 m^3 * 1.812 * 60 s` | 0.217 |
| Belief lock on one target | `0.005 Pz/s * 1 * 60 s` | 0.3 |
| Image formation | `instant` | 1.0 |
| Pattern cost | `0.01 × Q4 × (1 + 1.50)` | 176 |

| Quantity | Value |
|---|---|
| Effect energy | 1.5 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **177 Pz** (265.9 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0252 |
| Energy-equivalent tier T_E | 0.32 |
| Handling points | 1.50 |
| Grade score | 0.50 → L |

**Handling flags:** concentration, fragile, save or suck.

**Assumptions:** The text only says the phantoms surround and trap. The 40-foot cube, 1 minute concentration, the hold effect and its break on a successful repeat check are chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Phantom Hologram (4-I-L-PHA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Illusion | 5 | `0000000001011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | cube (40) | 13 | `0000000011011` |
| k5 Range | 120 feet | 3 | `0000000000111` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Vai’-Boemulse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivai’-Boemulse* · T6: *Rivai’-Boemulse* · T7: *Mivai’-Boemulse* · T8: *Nivai’-Boemulse* · T9: *Xyivai’-Boemulse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 1→12 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 3→12 4→0 | 4 |
| k5 Range | 0→8 1→9 2→10 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#3dcd64`.

![[Phantom Hologram (4-I-L-PHA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| School | Illusion | 0.625 | 0.975 | `#00c5ff` (512 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.960 | `#0074ff` (495 nm eq.) | source grid |
| Area | cube (40) | 0.361 | 0.999 | `#36ff00` (592 nm eq.) | source grid |
| Range | 120 feet | 0.176 | 0.975 | `#ffc900` (647 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.25. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·I·None`; the k4 to k6 lines (cube (40), 120 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·I·None` |
| Standard spectrometer detection range | 1.33 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Light, Introspection, 2x Flexibility. The working vector used by [[Recast Tension and Combination Affinity]] is `2c 1d 1F 1G 2h 1J` (2x Light, Life, Potential, Introspection, 2x Flexibility, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 29.5 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (2.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Illusion school with aspect lean Light, Introspection, 2x Flexibility. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Illusion]] |
| Affinity | [[Illusion]] (I) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Major Image (3-I-L-MIJ)|Major Image]] (base) · [[Illusory Body (Second Stage) (3-I-L-IBSS)|Illusory Body (Second Stage)]] (3) · [[Annihilation (4-E-L-ANN)|Annihilation]] (4) · [[Shadow Concealment (2-I-L-SCD)|Shadow Concealment]] (2) · [[Shadow Stealth (2-I-L-SSD)|Shadow Stealth]] (2) · [[Distorted Labyrinth (5-C-M-DLS)|Distorted Labyrinth]] (5) · [[Flames of Rebirth (3-C-L-FR)|Flames of Rebirth]] (3).


---

## Tactical Assessment

A cheap delaying tool: it pins an officer, pilot or scout in place long enough for heavier fire to land. Sensors see nothing solid, so it works best against lone targets without drone or sensor support.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Illusion]] · [[Spell Breakdown Procedure]] · [[Parzival]]
