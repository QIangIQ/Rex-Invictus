---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-0
  - spell/evocation
  - source/wmw
aliases:
  - "Cantrip Spell: Lightning Lure"
  - "Lightning Lure"
  - "0-V-L-LLH"
registry_id: 0-V-L-LLH
attribute_code: "0·Evo·Lightning·None·Self·Instantaneous"
incantation: "Cunin-’por"
tier: 0
school: Evocation
affinity: V
grade: L
pz_total: 2.2
pz_quantum: 128.8
t_e: -4.07
updated: 2026-11-28
---

**Lightning Lure** (`0-V-L-LLH`) is a Cantrip (Tier 0) working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2.2 Pz** against a slot quantum of 129 Pz, which puts its energy-equivalent tier at T_E -4.07 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 0 Workings]]
      - [[Evocation]]
        - **Lightning Lure** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `0-V-L-LLH` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `0·Evo·Lightning·None·Self·Instantaneous` |
| Incantation | *Cunin-’por* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | Cantrip (Tier 0) |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 1d8 lightning (mean 4.5) |
| Injury by tier | T0: 1d8 |
| Resistance check | strength; on success: negates |
| Practitioner lineages | Wizard, Sorcerer, Warlock |

### Effect

A violent streak of lightning lashes from the caster's fingertip at one creature within 15 feet. The creature makes a Strength resistance check; on a failure it is pulled up to 10 feet toward the caster and takes 1d8 lightning damage if it ends within 5 feet.

### Mechanism

A short lightning whip that both strikes and drags the target toward the caster.

### Magus World record

| Field | Value |
|---|---|
| Source rank | World of Gods level 0 (Weave) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 818 |
| Source figures | cast time: flick of a finger; range: ray |
| How it was derived or tested | Used as a show of force; no measurement. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Lightning lash on one target | `4.5 HP * 0.3 Pz/HP * F 0.5` | 0.675 |
| Pulling 80 kg about 3 m (to 3 m/s) | `0.5 * 80 kg * (3 m/s)^2 / 1500` | 0.24 |
| Pattern cost | `0.01 × Q0 × (1 + 0.00)` | 1.3 |

| Quantity | Value |
|---|---|
| Effect energy | 0.915 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2.2 Pz** (3.3 kJ) |
| Slot quantum Q0 | 129 Pz |
| Field gain (draw / quantum) | 0.0171 |
| Energy-equivalent tier T_E | -4.07 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** The source only shows a violent streak from a flicked finger; the pull, range and dice follow the usual form of this cantrip.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Lightning Lure (0-V-L-LLH) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 0 | 0 | `0000000000001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Lightning | 5 | `0000000001011` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Cunin-’por** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T1: *Sicunin-’por* · T2: *Hicunin-’por* · T3: *Licunin-’por* · T4: *Vicunin-’por* · T5: *Ticunin-’por* · T6: *Ricunin-’por* · T7: *Micunin-’por* · T8: *Nicunin-’por* · T9: *Xyicunin-’por*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 | 1 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6f735f`.

![[Lightning Lure (0-V-L-LLH) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 0 | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| Damage | Lightning | 0.429 | 0.912 | `#00ff25` (571 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| Range | Self | 0.706 | 0.779 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 0.34. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `0·V·Lightning`; the k4 to k6 lines (None, Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `0·V·Lightning` |
| Standard spectrometer detection range | 0.15 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 6.4 Pz (0.05 × Q0) |
| Counter drawn cold (all six layers) | 12.9 Pz (0.10 × Q0) |
| Unravel after completion | 12.9 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Heat, Light, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `3b 1c 2f 2j` (3x Heat, Light, 2x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 0.367 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the Cantrip (Tier 0) quantum of 129 Pz (1.7% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at Cantrip (Tier 0) up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 0 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Light and Radiance]], [[Precision Strikes]] |
| Element | [[Lightning Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Electric Jolt (0-V-L-EJ)|Electric Jolt]] (0) · [[Lightning Armour (3-A-L-LAG)|Lightning Armour]] (3) · [[Flare (0-V-L-FLR)|Flare]] (0) · [[Lightning Spear (4-V-L-LS)|Lightning Spear]] (4) · [[Magelight (0-V-L-MGL)|Magelight]] (0) · [[Acidic Aqua Shot (1-V-L-AAS)|Acidic Aqua Shot]] (1) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Shadow Sphere (1-V-L-SSA)|Shadow Sphere]] (1).


---

## Tactical Assessment

A show of force and a close-control trick; the source uses it to cow a crowd of captives.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 0 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
