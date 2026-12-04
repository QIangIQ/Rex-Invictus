---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/illusion
  - source/wmw
aliases:
  - "3rd Tier Spell: Illusory Body (Second Stage)"
  - "Illusory Body (Second Stage)"
  - "3-I-L-IBSS"
  - "Illusory Body: Second Stage"
registry_id: 3-I-L-IBSS
attribute_code: "3·Ill·None·None·Self·Up to 1 minute"
incantation: "Laiporse"
tier: 3
school: Illusion
affinity: I
grade: L
pz_total: 247.6
pz_quantum: 2586.2
t_e: 0.65
updated: 2026-11-28
---

**Illusory Body (Second Stage)** (`3-I-L-IBSS`) is a 3rd Tier working of the [[Illusion]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **248 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 0.65 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Illusion]]
        - **Illusory Body (Second Stage)** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-I-L-IBSS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Ill·None·None·Self·Up to 1 minute` |
| Incantation | *Laiporse* |
| Affinity | I (Illusion) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Illusion]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

The caster hides within darkness waves and can step out next to a target within 50 feet. The effect ends when they reappear or attack.

### Mechanism

The caster's body and emissions are folded into darkness-element waves, then released at a nearby point.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 358 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Part of the rank 2 spell models the chip deduced and field-tested in ch 358. |
| Base working | [[Invisibility (2-I-L-INV)]] |
| Consistency pass (2026-11-28) | Cost under a third of Invisibility a tier lower. Brought level with Invisibility. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Short shift to the target | `0.01 x 80 kg x 15 x 15 m / 1500, x 193 (consistency pass)` | 23.2 |
| [upkeep] darkness concealment (about 20 W) | `0.01333 Pz/s x 60 s, x 193 (consistency pass)` | 155 |
| [upkeep] emission masking | `0.001 Pz/s x 60 s, x 193 (consistency pass)` | 11.6 |
| Pattern cost | `0.01 × Q3 × (1 + 1.25)` | 58.2 |

| Quantity | Value |
|---|---|
| Effect energy | 23.2 Pz |
| Upkeep energy | 166 Pz (2.8 Pz/s) |
| **Total draw** | **248 Pz** (371.4 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.0957 |
| Energy-equivalent tier T_E | 0.65 |
| Handling points | 1.25 |
| Grade score | 0.25 → L |

**Handling flags:** concentration, fragile.

**Assumptions:** Range and duration chosen; ch 358 shows only one use.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Illusory Body (Second Stage) (3-I-L-IBSS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Illusion | 5 | `0000000001011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Laiporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilaiporse* · T5: *Tilaiporse* · T6: *Rilaiporse* · T7: *Milaiporse* · T8: *Nilaiporse* · T9: *Xyilaiporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 1→12 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#24a6bb`.

![[Illusory Body (Second Stage) (3-I-L-IBSS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| School | Illusion | 0.625 | 0.949 | `#00c5ff` (512 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.929 | `#0074ff` (495 nm eq.) | source grid |
| Range | Self | 0.706 | 0.921 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.39. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·I·None`; the k4 to k6 lines (None, Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·I·None` |
| Standard spectrometer detection range | 1.57 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 292 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Light, Introspection, 2x Flexibility. The working vector used by [[Recast Tension and Combination Affinity]] is `2c 1d 1F 1G 2h 1J` (2x Light, Life, Potential, Introspection, 2x Flexibility, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 41.3 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (9.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Illusion school with aspect lean Light, Introspection, 2x Flexibility. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Illusion]] |
| Affinity | [[Illusion]] (I) |
| Function | [[Utility Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Invisibility (2-I-L-INV)|Invisibility]] (base) · [[Phantom Hologram (4-I-L-PHA)|Phantom Hologram]] (4) · [[Shadow Concealment (2-I-L-SCD)|Shadow Concealment]] (2) · [[Shadow Stealth (2-I-L-SSD)|Shadow Stealth]] (2) · [[Flames of Rebirth (3-C-L-FR)|Flames of Rebirth]] (3) · [[Shadow Wings (3-T-L-SWA)|Shadow Wings]] (3) · [[Annihilation (4-E-L-ANN)|Annihilation]] (4) · [[Ghost Sound (0-I-L-GS)|Ghost Sound]] (0).


---

## Tactical Assessment

Lets a duellist close distance unseen for a decisive strike.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Illusion]] · [[Spell Breakdown Procedure]] · [[Parzival]]
