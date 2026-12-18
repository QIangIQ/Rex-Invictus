---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-1
  - spell/transmutation
  - source/wmw
aliases:
  - "1st Tier Spell: Basic Transfiguration"
  - "Basic Transfiguration"
  - "1-T-L-BTS"
  - "Basic Transfiguration (disguise)"
registry_id: 1-T-L-BTS
attribute_code: "1·Tra·None·None·Self·1 hour"
incantation: "Siepora"
tier: 1
school: Transmutation
affinity: T
grade: L
pz_total: 9.1
pz_quantum: 350.0
t_e: -2.65
updated: 2026-11-28
---

**Basic Transfiguration** (`1-T-L-BTS`) is a 1st Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **9.1 Pz** against a slot quantum of 350 Pz, which puts its energy-equivalent tier at T_E -2.65 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 1 Workings]]
      - [[Transmutation]]
        - **Basic Transfiguration** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `1-T-L-BTS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `1·Tra·None·None·Self·1 hour` |
| Incantation | *Siepora* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 1st Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | Self |
| Area | single point or target |
| Duration | 1 hour |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster reshapes their face and build and thins the energy waves they give off, so they are harder to recognise. Only weaker observers are fooled by the masked waves.

### Mechanism

The field shifts soft tissue into a new outline and spreads the caster's emissions over a wider band so their signature reads weaker.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 0 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 41, 44, 140 |
| Source figures | other: chip optimisation needs 7 spiritual force, 14 days 5 hours, plus Spirit Research Studies and Obscure Runes data |
| How it was derived or tested | Chip feasibility check gave an exact optimisation cost in spiritual force, time and missing knowledge (ch 44). |
| Base working | [[Alter Self (2-T-L-AST)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Reshaping about 2 kg of soft tissue | `2 kg x 10 Pz/kg x 0.1 (reshaping, not creation)` | 2.0 |
| [upkeep] damping the caster's energy waves | `0.001 Pz/s x 3600 s (1 hour)` | 3.6 |
| Pattern cost | `0.01 × Q1 × (1 + 0.00)` | 3.5 |

| Quantity | Value |
|---|---|
| Effect energy | 2.0 Pz |
| Upkeep energy | 3.6 Pz (0.001 Pz/s) |
| **Total draw** | **9.1 Pz** (13.6 kJ) |
| Slot quantum Q1 | 350 Pz |
| Field gain (draw / quantum) | 0.026 |
| Energy-equivalent tier T_E | -2.65 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Reshaped mass, reshaping rate and 1 hour duration chosen. The chip's 7 spiritual force figure is a one-time optimisation cost, not cast cost.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Basic Transfiguration (1-T-L-BTS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 1 | 1 | `0000000000011` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | 1 hour | 0 | `0000000000001` |

### Incantation

Spoken as **Siepora** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T2: *Hisiepora* · T3: *Lisiepora* · T4: *Visiepora* · T5: *Tisiepora* · T6: *Risiepora* · T7: *Misiepora* · T8: *Nisiepora* · T9: *Xyisiepora*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 | 2 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 | 1 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#ad3670`.

![[Basic Transfiguration (1-T-L-BTS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 1 | 0.100 | 1.000 | `#ff5d00` (670 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.741 | `#9600ff` (438 nm eq.) | source grid |
| Duration | 1 hour | 0.053 | 0.999 | `#ff1c00` (684 nm eq.) | source grid |
| Range | Self | 0.706 | 0.832 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 0.96. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `1·T·None`; the k4 to k6 lines (None, Self, 1 hour) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `1·T·None` |
| Standard spectrometer detection range | 0.30 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 17.5 Pz (0.05 × Q1) |
| Counter drawn cold (all six layers) | 35.0 Pz (0.10 × Q1) |
| Unravel after completion | 35.7 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 1.5 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 1st Tier quantum of 350 Pz (2.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 1st Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 1 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Terrain and Matter Shaping]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Alter Self (2-T-L-AST)|Alter Self]] (base) · [[Sharpen (0-T-L-SHR)|Sharpen]] (0) · [[Reveal All (1-D-L-RA)|Reveal All]] (1) · [[Summon Metal (1-C-L-SM)|Summon Metal]] (1) · [[Animate Rope (1-T-L-ARI)|Animate Rope]] (1) · [[Enchant Item (1-T-L-EI)|Enchant Item]] (1).


---

## Tactical Assessment

An infiltration tool against sentries without detectors; trained sensors still see through the emission masking.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 1 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
