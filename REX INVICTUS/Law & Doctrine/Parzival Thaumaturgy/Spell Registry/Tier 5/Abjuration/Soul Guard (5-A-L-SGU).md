---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/abjuration
  - source/wmw
aliases:
  - "5th Tier Spell: Soul Guard"
  - "Soul Guard"
  - "5-A-L-SGU"
registry_id: 5-A-L-SGU
attribute_code: "5·Abj·None·None·Self·Up to 1 hour"
incantation: "Taporsi"
tier: 5
school: Abjuration
affinity: A
grade: L
pz_total: 656.9
pz_quantum: 19109.4
t_e: 1.63
updated: 2026-11-28
---

**Soul Guard** (`5-A-L-SGU`) is a 5th Tier working of the [[Abjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **657 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 1.63 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Abjuration]]
        - **Soul Guard** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-A-L-SGU` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Abj·None·None·Self·Up to 1 hour` |
| Incantation | *Taporsi* |
| Affinity | A (Abjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Abjuration]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 1 hour (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer, Warlock |

### Effect

Runic chains wrap the caster's truesoul and point mass. While the spell lasts the caster has advantage against attempts to invade the soul or drag the truesoul into an illusion, and the chains absorb up to 400 points of soul attack before failing.

### Mechanism

The spell builds a tight lattice of runes around the core of the mind that resists being pried loose; it adjusts its structure to each probe, which lowers the running cost.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 (Morning Star) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 614, 615 |
| Source figures | cast time: instant; range: self; cost: soul force, lowered by live chip tuning; duration: while sustained; success rate: deduction 97.6%; other: Green lustre in the eyes; runic chains form round the point mass in the sea of consciousness |
| How it was derived or tested | Chip deduced it overnight from Spirit Warlock bloodline models plus the soul database (reached 97.6%), citing sources; in use it auto-adjusted its structure and cut soul force consumption. |
| Base working | [[Mind Blank (8-A-L-MB)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Soul ward capacity about 400 degrees | `400 degrees * 1 Pz/degree` | 400 |
| [upkeep] runic chains around the point mass (after live tuning) | `0.005 Pz/s * 3600 s` | 18.0 |
| Pattern cost | `0.01 × Q5 × (1 + 0.25)` | 239 |

| Quantity | Value |
|---|---|
| Effect energy | 400 Pz |
| Upkeep energy | 18.0 Pz (0.005 Pz/s) |
| **Total draw** | **657 Pz** (985.3 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.0344 |
| Energy-equivalent tier T_E | 1.63 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** Capacity and duration are chosen; the text gives a 97.6% deduction, instant self-cast, a soul-force cost that live tuning reduced, and protection against truesoul illusions.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Soul Guard (5-A-L-SGU) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Abjuration | 0 | `0000000000001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 hour | 12 | `0000000011001` |

### Incantation

Spoken as **Taporsi** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritaporsi* · T7: *Mitaporsi* · T8: *Nitaporsi* · T9: *Xyitaporsi*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 | 1 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 3→10 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#3a89af`.

![[Soul Guard (5-A-L-SGU) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| School | Abjuration | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Duration | Up to 1 hour | 0.632 | 0.991 | `#00c0ff` (511 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.82. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·A·None`; the k4 to k6 lines (None, Self, Up to 1 hour) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·A·None` |
| Standard spectrometer detection range | 2.56 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,915 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Rigidity, Hope, Stagnancy. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1H 1i 2J` (Within, Light, Life, Potential, Rigidity, Hope, 2x Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 109 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (3.4% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Abjuration school with aspect lean Within, Rigidity, Hope, Stagnancy. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Abjuration]] |
| Affinity | [[Abjuration]] (A) |
| Function | [[Necromantic and Soul Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Mind Blank (8-A-L-MB)|Mind Blank]] (base) · [[Soul Armour (5-A-L-SAU)|Soul Armour]] (5) · [[Soul Web (5-T-L-SWU)|Soul Web]] (5) · [[Bloodline Shield (5-A-L-BSO)|Bloodline Shield]] (5) · [[Alternative World Reincarnation (8-N-L-AWR)|Alternative World Reincarnation]] (8) · [[Scale Shield (4-A-L-SSL)|Scale Shield]] (4) · [[Shadow Clone (2-I-M-SCA)|Shadow Clone]] (2).


---

## Tactical Assessment

Protection for commanders and casters facing telepathic or soul-level attackers, including demigods who dominate minds directly. It leaves the body unprotected.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Abjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
