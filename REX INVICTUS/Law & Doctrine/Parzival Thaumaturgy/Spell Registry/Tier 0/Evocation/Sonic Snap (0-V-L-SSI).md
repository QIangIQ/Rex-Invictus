---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-0
  - spell/evocation
  - source/wmw
aliases:
  - "Cantrip Spell: Sonic Snap"
  - "Sonic Snap"
  - "0-V-L-SSI"
registry_id: 0-V-L-SSI
attribute_code: "0·Evo·None·cone (15)·Self·Instantaneous"
incantation: "Cu’-Nupor"
tier: 0
school: Evocation
affinity: V
grade: L
pz_total: 1.6
pz_quantum: 128.8
t_e: -4.38
updated: 2026-11-28
---

**Sonic Snap** (`0-V-L-SSI`) is a Cantrip (Tier 0) working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1.6 Pz** against a slot quantum of 129 Pz, which puts its energy-equivalent tier at T_E -4.38 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 0 Workings]]
      - [[Evocation]]
        - **Sonic Snap** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `0-V-L-SSI` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `0·Evo·None·cone (15)·Self·Instantaneous` |
| Incantation | *Cu’-Nupor* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | Cantrip (Tier 0) |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Self |
| Area | cone (15) |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Resistance check | constitution; on success: negates |
| Practitioner lineages | Wizard, Sorcerer, Bard |

### Effect

A deafening crack sounds from the caster. Each creature in a 15-foot cone makes a Constitution resistance check; on a failure it is deafened and dizzy, with disadvantage on attacks, until the end of its next turn.

### Mechanism

The field releases a single sharp pressure wave that overloads the ear and balance sense.

### Magus World record

| Field | Value |
|---|---|
| Source rank | World of Gods level 0 (Weave) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 799, 804 |
| Source figures | cast time: instantaneous |
| How it was derived or tested | Paired with Flare against assassins; no measurement. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Acoustic pulse (about 500 J) | `500 J / 1500` | 0.333 |
| Pattern cost | `0.01 × Q0 × (1 + 0.00)` | 1.3 |

| Quantity | Value |
|---|---|
| Effect energy | 0.333 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1.6 Pz** (2.4 kJ) |
| Slot quantum Q0 | 129 Pz |
| Field gain (draw / quantum) | 0.0126 |
| Energy-equivalent tier T_E | -4.38 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** The source shows it cast with a single syllable, deafening three assassins and leaving them giddy; cone size, energy and duration are chosen.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Sonic Snap (0-V-L-SSI) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 0 | 0 | `0000000000001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | cone (15) | 1 | `0000000000011` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Cu’-Nupor** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T1: *Sicu’-Nupor* · T2: *Hicu’-Nupor* · T3: *Licu’-Nupor* · T4: *Vicu’-Nupor* · T5: *Ticu’-Nupor* · T6: *Ricu’-Nupor* · T7: *Micu’-Nupor* · T8: *Nicu’-Nupor* · T9: *Xyicu’-Nupor*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]]. This attribute set is shared with other workings, so the glyph carries 1 centre dot(s) to tell it apart.

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 | 1 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 | 2 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#a43e56`.

![[Sonic Snap (0-V-L-SSI) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 0 | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| Area | cone (15) | 0.028 | 1.000 | `#ff0003` (692 nm eq.) | source grid |
| Range | Self | 0.706 | 0.779 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 0.21. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `0·V·None`; the k4 to k6 lines (cone (15), Self, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `0·V·None` |
| Standard spectrometer detection range | 0.13 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 6.4 Pz (0.05 × Q0) |
| Counter drawn cold (all six layers) | 12.9 Pz (0.10 × Q0) |
| Unravel after completion | 12.9 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1b 1c 1d 1f` (Heat, Light, Life, Energy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 0.27 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the Cantrip (Tier 0) quantum of 129 Pz (1.3% of it). |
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
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Ghost Sound (0-I-L-GS)|Ghost Sound]] (0) · [[Static Electricity Field (2-V-L-SEF)|Static Electricity Field]] (2) · [[Enchant Item (1-T-L-EI)|Enchant Item]] (1) · [[Level Two Lock (1-A-L-LTL)|Level Two Lock]] (1) · [[Shapeshifting (1-T-L-SHPP)|Shapeshifting]] (1) · [[Electric Jolt (0-V-L-EJ)|Electric Jolt]] (0) · [[Flare (0-V-L-FLR)|Flare]] (0) · [[Lightning Lure (0-V-L-LLH)|Lightning Lure]] (0).


---

## Tactical Assessment

Paired with a flash to break an ambush in close quarters; hearing protection blunts it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 0 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
