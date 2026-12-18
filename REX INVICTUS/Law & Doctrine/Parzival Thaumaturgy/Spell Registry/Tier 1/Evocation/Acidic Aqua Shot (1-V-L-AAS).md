---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-1
  - spell/evocation
  - source/wmw
aliases:
  - "1st Tier Spell: Acidic Aqua Shot"
  - "Acidic Aqua Shot"
  - "1-V-L-AAS"
registry_id: 1-V-L-AAS
attribute_code: "1·Evo·Acid·None·25 feet·Instantaneous"
incantation: "Sucid-’bas"
tier: 1
school: Evocation
affinity: V
grade: L
pz_total: 8.5
pz_quantum: 350.0
t_e: -2.72
updated: 2026-11-28
---

**Acidic Aqua Shot** (`1-V-L-AAS`) is a 1st Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **8.5 Pz** against a slot quantum of 350 Pz, which puts its energy-equivalent tier at T_E -2.72 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 1 Workings]]
      - [[Evocation]]
        - **Acidic Aqua Shot** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `1-V-L-AAS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `1·Evo·Acid·None·25 feet·Instantaneous` |
| Incantation | *Sucid-’bas* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 1st Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 25 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 2d6 acid (mean 7) |
| Injury by tier | T1: 2d6 |
| Delivery | aimed ranged working |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster hurls a ball of strongly corrosive liquid at one creature within 7 metres, steering it slightly in flight. On a hit the acid eats through armour and flesh.

### Mechanism

The pattern condenses water into a dense acid globule and holds a thin guidance thread on it, so the caster can correct its course by a few degrees before impact.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 0 (level 2 acolyte) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 29, 30, 31, 32, 43, 66 |
| Source figures | degrees: 5 (magical corrosive); cast time: 3 seconds; range: 7 m; cost: 2 spiritual force, 2 magic power; other: prerequisites Foundations of Negative Energy, Psychology |
| How it was derived or tested | Chip learned the model in 106 h 32 min instead of 3+ months; power tested on armoured dummies in a test room and matched the chip estimate of 5 degrees. |
| Base working | [[Acid Splash (0-C-L-AS)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| delivered effect (5 degrees) | `5 degrees x 1 Pz/degree` | 5.0 |
| Pattern cost | `0.01 × Q1 × (1 + 0.00)` | 3.5 |

| Quantity | Value |
|---|---|
| Effect energy | 5.0 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **8.5 Pz** (12.8 kJ) |
| Slot quantum Q1 | 350 Pz |
| Field gain (draw / quantum) | 0.0243 |
| Energy-equivalent tier T_E | -2.72 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Energy from the measured 5 degrees. Cast time of 3 s read as one action; 7 m rounded to 25 feet. Dice chosen for table use only.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Acidic Aqua Shot (1-V-L-AAS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 1 | 1 | `0000000000011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Acid | 0 | `0000000000001` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 25 feet | 20 | `0000000101001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Sucid-’bas** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T2: *Hisucid-’bas* · T3: *Lisucid-’bas* · T4: *Visucid-’bas* · T5: *Tisucid-’bas* · T6: *Risucid-’bas* · T7: *Misucid-’bas* · T8: *Nisucid-’bas* · T9: *Xyisucid-’bas*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 | 2 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 | 1 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 5→0 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#c18122`.

![[Acidic Aqua Shot (1-V-L-AAS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 1 | 0.100 | 1.000 | `#ff5d00` (670 nm eq.) | source grid |
| Damage | Acid | 0.071 | 1.000 | `#ff3700` (679 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.923 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.995 | `#ff0028` (700 nm eq.) | source grid |
| Range | 25 feet | 0.265 | 0.987 | `#bdff00` (621 nm eq.) | RI half-step |

Relative luminosity scales with initial energy: log10(E) = 0.93. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `1·V·Acid`; the k4 to k6 lines (None, 25 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `1·V·Acid` |
| Standard spectrometer detection range | 0.29 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 17.5 Pz (0.05 × Q1) |
| Counter drawn cold (all six layers) | 35.0 Pz (0.10 × Q1) |
| Unravel after completion | 35.0 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Death, 2x Diminutive and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1D 2E 2f 1j` (2x Heat, Death, 2x Diminutive, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1.4 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 1st Tier quantum of 350 Pz (2.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 1st Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 1 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Acid Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Acid Splash (0-C-L-AS)|Acid Splash]] (base) · [[Mostar Corrosive Ball (2-V-L-MCB)|Mostar Corrosive Ball]] (2) · [[Lance of Corrosion (3-V-L-LCN)|Lance of Corrosion]] (3) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Electric Jolt (0-V-L-EJ)|Electric Jolt]] (0) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2) · [[Lightning Lure (0-V-L-LLH)|Lightning Lure]] (0) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2).


---

## Tactical Assessment

An acolyte-grade sidearm; useful against light vehicles and sensors where corrosion matters more than blast.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 1 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
