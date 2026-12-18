---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-7
  - spell/conjuration
  - source/wmw
aliases:
  - "7th Tier Spell: Singularity"
  - "Singularity"
  - "7-P-L-SNG"
registry_id: 7-P-L-SNG
attribute_code: "7·Con·Force·None·60 feet·Instantaneous"
incantation: "Meton-’wyn"
tier: 7
school: Conjuration
affinity: P
grade: L
pz_total: 15545.7
pz_quantum: 141200.1
t_e: 4.79
updated: 2026-11-28
---

**Singularity** (`7-P-L-SNG`) is a 7th Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **15,546 Pz** against a slot quantum of 141,200 Pz, which puts its energy-equivalent tier at T_E 4.79 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 7 Workings]]
      - [[Conjuration]]
        - **Singularity** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `7-P-L-SNG` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `7·Con·Force·None·60 feet·Instantaneous` |
| Incantation | *Meton-’wyn* |
| Affinity | P (Pure field construct) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 7th Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | somatic (glyph kata) |
| Ritual | no |
| Injury | 20d6 force (mean 70) |
| Injury by tier | T7: 20d6 |
| Resistance check | strength; on success: no effect |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

A silent black hole opens on one creature of Huge size or smaller and swallows it. A creature already held cannot resist; others make a Strength resistance check to escape the pull.

### Mechanism

The field opens a small, short-lived gravity well that drags the target in and crushes it before closing.

### Magus World record

| Field | Value |
|---|---|
| Source rank | World of Gods high rank (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 910 |
| Source figures | cast_time: noiseless; cost: spell slot; duration: seconds; other: used straight after Shadow Jump |
| How it was derived or tested | None; whole ambush took a few seconds. |
| Base working | [[Arcane Singularity (3-C-L-ASA)]] |
| Consistency pass (2026-11-28) | Cost 6 times Arcane Singularity for four tiers' difference. Brought to one step below the tier-scaled figure. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| pull into horizon | `8000 kg x 30 m/s^2 x 15 m / 1500, x 5.68 (consistency pass)` | 13,622 |
| crushing | `70 HP x kappa_force 0.40 x F 1.0, x 5.68 (consistency pass)` | 159 |
| Pattern cost | `0.01 × Q7 × (1 + 0.25)` | 1,765 |

| Quantity | Value |
|---|---|
| Effect energy | 13,781 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **15,546 Pz** (23,318.5 kJ) |
| Slot quantum Q7 | 141,200 Pz |
| Field gain (draw / quantum) | 0.11 |
| Energy-equivalent tier T_E | 4.79 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** save or suck.

**Assumptions:** Level 7 chosen for a World of Gods high-rank spell. Earth dragon taken as 8000 kg. The swallowed body is not counted as sent to another plane; 20d6 force crushing assumed.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Singularity (7-P-L-SNG) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 7 | 7 | `0000000001111` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | Force | 4 | `0000000001001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Meton-’wyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T8: *Nimeton-’wyn* · T9: *Xyimeton-’wyn*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 3→2 | 4 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 3→0 | 2 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#679876`.

![[Singularity (7-P-L-SNG) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 7 | 0.700 | 1.000 | `#005eff` (490 nm eq.) | source grid |
| Damage | Force | 0.357 | 0.943 | `#3bff00` (593 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.848 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.783 | `#ff0028` (700 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.994 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.19. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `7·C·Force`; the k4 to k6 lines (None, 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `7·C·Force` |
| Standard spectrometer detection range | 12.47 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 7,060 Pz (0.05 × Q7) |
| Counter drawn cold (all six layers) | 14,120 Pz (0.10 × Q7) |
| Unravel after completion | 14,120 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Beyond, Introspection, 2x Movement and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2a 1e 1F 1G 3j` (2x Beyond, Prodigious, Potential, Introspection, 3x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 2,591 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 7th Tier quantum of 141,200 Pz (11.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 7th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 7 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Pure]] (P) |
| Function | [[Precision Strikes]] |
| Element | [[Force Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Arcane Singularity (3-C-L-ASA)|Arcane Singularity]] (base) · [[Mage Sword (7-P-L-MSG)|Mage Sword]] (7) · [[Shattering Fist (9-P-L-SFT)|Shattering Fist]] (9) · [[Void Blade (4-P-L-VB)|Void Blade]] (4) · [[Void Devourer (5-P-L-VDI)|Void Devourer]] (5) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Lance of Longinus (8-V-L-LL)|Lance of Longinus]] (8) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4).


---

## Tactical Assessment

Removes a single large target, such as a vehicle or monster, in seconds without noise; pairs with a hold or infiltration jump.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 7 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
