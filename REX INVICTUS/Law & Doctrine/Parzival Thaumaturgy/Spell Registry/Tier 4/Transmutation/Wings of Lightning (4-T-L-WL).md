---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/transmutation
  - source/wmw
aliases:
  - "4th Tier Spell: Wings of Lightning"
  - "Wings of Lightning"
  - "4-T-L-WL"
registry_id: 4-T-L-WL
attribute_code: "4·Tra·None·None·Self·Up to 1 minute"
incantation: "Vieporse"
tier: 4
school: Transmutation
affinity: T
grade: L
pz_total: 515.2
pz_quantum: 7029.9
t_e: 1.39
updated: 2026-11-28
---

**Wings of Lightning** (`4-T-L-WL`) is a 4th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **515 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 1.39 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Transmutation]]
        - **Wings of Lightning** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-T-L-WL` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Tra·None·None·Self·Up to 1 minute` |
| Incantation | *Vieporse* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Transmutation]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

Two giant blue lightning wings sprout from the caster's back. For the duration the caster gains a flying speed and can dash in bursts, moving up to three times its normal speed as a streak of lightning.

### Mechanism

The bloodline current forms wing-shaped thrust fields that accelerate the body along a charged channel, so the caster moves almost as a discharge does.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 (Thorned Thunderbird) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 688 |
| Source figures | range: self; other: Sudden speed increase |
| How it was derived or tested | Classified by the chip from bloodline activity. |
| Base working | [[Haste (3-T-L-HST)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Ten sprint bursts (80 kg to 40 m/s each) | `10 * 0.5 * 80 kg * (40 m/s)^2 / 1500` | 427 |
| [upkeep] lift from the wings | `0.0105 Pz/s * 60 s (0.02 * 80 kg * 9.81 / 1500 per s)` | 0.63 |
| Pattern cost | `0.01 × Q4 × (1 + 0.25)` | 87.9 |

| Quantity | Value |
|---|---|
| Effect energy | 427 Pz |
| Upkeep energy | 0.63 Pz (0.0105 Pz/s) |
| **Total draw** | **515 Pz** (772.8 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0733 |
| Energy-equivalent tier T_E | 1.39 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Speed, burst count and duration are chosen; the text gives a sudden speed increase and the look of a streak of blue lightning.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Wings of Lightning (4-T-L-WL) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Vieporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivieporse* · T6: *Rivieporse* · T7: *Mivieporse* · T8: *Nivieporse* · T9: *Xyivieporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#2376bc`.

![[Wings of Lightning (4-T-L-WL) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.893 | `#9600ff` (438 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.960 | `#0074ff` (495 nm eq.) | source grid |
| Range | Self | 0.706 | 0.954 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.71. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·T·None`; the k4 to k6 lines (None, Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·T·None` |
| Standard spectrometer detection range | 2.27 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 703 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 85.9 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (7.3% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Light and Radiance]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Haste (3-T-L-HST)|Haste]] (base) · [[Flight of the Dragon (4-T-L-FDI)|Flight of the Dragon]] (4) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Floating Light (3-A-L-FLO)|Floating Light]] (3) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Eternal Light (2-V-L-EL)|Eternal Light]] (2) · [[Corrosion (5-T-L-CRR)|Corrosion]] (5) · [[Kemoyin Serpent Transformation (5-T-M-KST)|Kemoyin Serpent Transformation]] (5).


---

## Tactical Assessment

A rapid closing and evasion tool for strike teams; it beats infantry reaction times but leaves a bright trail that radar and optics can follow.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
