---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/enchantment
  - source/wmw
aliases:
  - "2nd Tier Spell: Derkoff Spirit Enticing Spell"
  - "Derkoff Spirit Enticing Spell"
  - "2-E-M-DSES"
registry_id: 2-E-M-DSES
attribute_code: "2·Enc·Fire·None·60 feet·Up to 10 minutes"
incantation: "Hoire-’wynly"
tier: 2
school: Enchantment
affinity: E
grade: M
pz_total: 369.0
pz_quantum: 951.4
t_e: 1.05
updated: 2026-11-28
---

**Derkoff Spirit Enticing Spell** (`2-E-M-DSES`) is a 2nd Tier working of the [[Enchantment]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **369 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E 1.05 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Enchantment]]
        - **Derkoff Spirit Enticing Spell** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-E-M-DSES` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Enc·Fire·None·60 feet·Up to 10 minutes` |
| Incantation | *Hoire-’wynly* |
| Affinity | E (Enchantment) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Enchantment]] |
| Casting time | 10 minutes |
| Range | 60 feet |
| Area | single point or target |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: a pink gemstone focus and runed materials fed into the flame, consumed |
| Ritual | no |
| Practitioner lineages | Wizard, Warlock |

### Effect

A flame on a gemstone focus lures nearby spirits, which forget to self-destruct and gather around it. Once the flame turns pure purple, the spirits melt away.

### Mechanism

The field broadcasts a calming signal through the gemstone while the purple flame breaks down the energy bodies that gather to it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 (upgraded) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 180 |
| Source figures | other: pink gemstone focus, runes carved around flames |
| How it was derived or tested | Upgrade built from prior chip calculations. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Purple dissolving flame | `500 W x 600 s / 1500` | 200 |
| [upkeep] luring about 50 spirits | `0.25 Pz/s x 600 s` | 150 |
| Pattern cost | `0.01 × Q2 × (1 + 1.00)` | 19.0 |

| Quantity | Value |
|---|---|
| Effect energy | 200 Pz |
| Upkeep energy | 150 Pz (0.25 Pz/s) |
| **Total draw** | **369 Pz** (553.5 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 0.388 |
| Energy-equivalent tier T_E | 1.05 |
| Handling points | 1.00 |
| Grade score | 0.53 → M |

**Handling flags:** concentration, costly material, consumed material, long cast.

**Assumptions:** Spirit count, flame power and timings chosen; the text describes only the upgrade outcome (ch 180).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Derkoff Spirit Enticing Spell (2-E-M-DSES) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Enchantment | 3 | `0000000000111` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Hoire-’wynly** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihoire-’wynly* · T4: *Vihoire-’wynly* · T5: *Tihoire-’wynly* · T6: *Rihoire-’wynly* · T7: *Mihoire-’wynly* · T8: *Nihoire-’wynly* · T9: *Xyihoire-’wynly*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 1→12 2→0 | 3 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#62cc5e`.

![[Derkoff Spirit Enticing Spell (2-E-M-DSES) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.996 | `#9cff00` (614 nm eq.) | source grid |
| School | Enchantment | 0.375 | 0.985 | `#20ff00` (588 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.841 | `#1e00ff` (463 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.927 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.57. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·E·Fire`; the k4 to k6 lines (None, 60 feet, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·E·Fire` |
| Standard spectrometer detection range | 1.92 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 125 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Within, Introspection, Flexibility, Hope. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1b 1c 1f 1G 1h 1i 1j` (Within, Heat, Light, Energy, Introspection, Flexibility, Hope, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 61.5 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 2nd Tier quantum of 951 Pz (38.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Enchantment school with aspect lean Within, Introspection, Flexibility, Hope. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Enchantment]] |
| Affinity | [[Enchantment]] (E) |
| Function | [[Precision Strikes]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Ring of Fire Resistance (3-A-L-RFRG)|Ring of Fire Resistance]] (3) · [[Fatality's Tip (4-V-L-FST)|Fatality's Tip]] (4) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5) · [[Arcane Missile (2-P-L-AMC)|Arcane Missile]] (2) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2) · [[Crimson Palm (2-T-L-CPI)|Crimson Palm]] (2) · [[Frost Innate (2-V-L-FI)|Frost Innate]] (2) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2).


---

## Tactical Assessment

Clears haunted or spirit-infested ground without spirits detonating; useful before occupying a ritual site.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Enchantment]] · [[Spell Breakdown Procedure]] · [[Parzival]]
