---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/evocation
  - source/wmw
aliases:
  - "5th Tier Spell: Blood Flame"
  - "Blood Flame"
  - "5-V-L-BF"
registry_id: 5-V-L-BF
attribute_code: "5·Evo·Fire·None·Self·10 minutes"
incantation: "Tuire-’pors"
tier: 5
school: Evocation
affinity: V
grade: L
pz_total: 12700.5
pz_quantum: 19109.4
t_e: 4.59
updated: 2026-11-28
---

**Blood Flame** (`5-V-L-BF`) is a 5th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **12,701 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 4.59 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Evocation]]
        - **Blood Flame** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-V-L-BF` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Evo·Fire·None·Self·10 minutes` |
| Incantation | *Tuire-’pors* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Evocation]] |
| Casting time | 1 bonus action |
| Range | Self |
| Area | single point or target |
| Duration | 10 minutes |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 2d8 fire (mean 9) |
| Injury by tier | T5: 2d8 |
| Practitioner lineages | Warlock |

### Effect

A blood-red flame rages above and around the caster for the duration. Ice, frost and cold attacks that reach the caster are sublimed, and a creature that hits the caster with a melee attack takes 2d8 fire damage.

### Mechanism

A bloodline flame hangs above the caster as a heat source hot enough to turn ice straight to vapour, and it meets incoming cold with its own heat.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 4 (Leylin) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 529 |
| Source figures | no figures given |
| How it was derived or tested | Observed only. |
| Base working | [[Fire Shield (4-V-L-FSR)]] |
| Consistency pass (2026-11-28) | Kept: the cost is the physical heat needed to sublime the ice it is shown melting. Fire Shield only shields its bearer, so the bases differ in function. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Subliming incoming ice (about 5 kg at 2.85 MJ/kg) | `5 kg * 2.85e6 J/kg / 1500` | 9,500 |
| Retaliation on melee attackers (3 hits) | `9 HP * 0.7 Pz/HP * F 0.5 * 3` | 9.4 |
| [upkeep] flame output above the caster (about 7.5 kW) | `5 Pz/s * 600 s` | 3,000 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 9,509 Pz |
| Upkeep energy | 3,000 Pz (5.0 Pz/s) |
| **Total draw** | **12,701 Pz** (19,050.8 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.665 |
| Energy-equivalent tier T_E | 4.59 |
| Handling points | 0.00 |
| Grade score | -0.20 → L |

**Handling flags:** none.

**Assumptions:** Sublimation mass, flame power, duration and retaliation dice are chosen; the text shows it subliming a large amount of ice that later broke its seal.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Blood Flame (5-V-L-BF) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 10 minutes | 4 | `0000000001001` |

### Incantation

Spoken as **Tuire-’pors** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Rituire-’pors* · T7: *Mituire-’pors* · T8: *Nituire-’pors* · T9: *Xyituire-’pors*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 3→10 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#44dd6b`.

![[Blood Flame (5-V-L-BF) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.977 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | 10 minutes | 0.263 | 0.972 | `#bdff00` (621 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.10. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·V·Fire`; the k4 to k6 lines (None, Self, 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·V·Fire` |
| Standard spectrometer detection range | 11.27 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 2,511 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 2,117 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (66.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Precision Strikes]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Fire Shield (4-V-L-FSR)|Fire Shield]] (base) · [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Desas' Flying Palm (5-V-L-DFP)|Desas' Flying Palm]] (5) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Ring of Fire Resistance (3-A-L-RFRG)|Ring of Fire Resistance]] (3) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Derkoff Spirit Enticing Spell (2-E-M-DSES)|Derkoff Spirit Enticing Spell]] (2).


---

## Tactical Assessment

Protection against cryogenic weapons and cold-element casters, used with a physical defence such as scales. A strong cold attack can still punch through it.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
