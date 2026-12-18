---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/evocation
  - source/wmw
aliases:
  - "10th Tier Spell: Chain Contingency"
  - "Chain Contingency"
  - "10-V-L-CCA"
registry_id: 10-V-L-CCA
attribute_code: "10·Evo·None·None·Self·until triggered (assumed 30 days)"
incantation: "Zyuporbil"
tier: 10
school: Evocation
affinity: V
grade: L
pz_total: 123125.4
pz_quantum: 2836079.4
t_e: 6.86
updated: 2026-11-28
---

**Chain Contingency** (`10-V-L-CCA`) is a 10th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **123,125 Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 6.86 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Evocation]]
        - **Chain Contingency** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-V-L-CCA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Evo·None·None·Self·until triggered (assumed 30 days)` |
| Incantation | *Zyuporbil* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Evocation]] |
| Casting time | 8 hours |
| Range | Self |
| Area | single point or target |
| Duration | until triggered (assumed 30 days) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

The caster stores a chain of spells that fire automatically, in order, when set conditions are met. Setting it up takes one night.

### Mechanism

The field holds several spell patterns ready on the caster and releases them in sequence when the trigger is sensed.

### Magus World record

| Field | Value |
|---|---|
| Source rank | legendary arcane spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1015 |
| Source figures | cast_time: one night to set up; range: self; cost: large spiritual force and arcane energy, offset by divine force; duration: until triggered |
| How it was derived or tested | Chip analysed the model to 100% and branded it into Leylin's mind; divine force covered losses in a cycle. |
| Base working | [[Contingency (6-V-L-CNTI)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| stored-spell pattern bank | `3 x 0.01 x Q10` | 85,082 |
| [upkeep] trigger watch | `0.001 Pz/s x 2.592e6 s` | 2,592 |
| Pattern cost | `0.01 × Q10 × (1 + 0.25)` | 35,451 |

| Quantity | Value |
|---|---|
| Effect energy | 85,082 Pz |
| Upkeep energy | 2,592 Pz (0.001 Pz/s) |
| **Total draw** | **123,125 Pz** (184,688.1 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.0434 |
| Energy-equivalent tier T_E | 6.86 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** long cast.

**Assumptions:** Three stored legendary spells and a 30-day watch assumed. Divine force covered losses in the source.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Chain Contingency (10-V-L-CCA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | until triggered (assumed 30 days) | 33 | `0000001000011` |

### Incantation

Spoken as **Zyuporbil** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 6→0 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#8450cb`.

![[Chain Contingency (10-V-L-CCA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | until triggered (assumed 30 days) | 0.974 | 1.000 | `#ff00df` (408 nm eq.) | RI half-step |
| Range | Self | 0.706 | 0.958 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 5.09. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·V·None`; the k4 to k6 lines (None, Self, until triggered (assumed 30 days)) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·V·None` |
| Standard spectrometer detection range | 35.09 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 284,126 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1b 1c 1d 1f` (Heat, Light, Life, Energy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 20,521 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (4.3% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Endures independently once set, which places it under the decay clause of ULMTU-XIII. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIII]] | Lex Impermanentiae | Long-lived patterns drift toward reversion unless refreshed from a source that satisfies ULMTU-I. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Linking and Triggers]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Contingency (6-V-L-CNTI)|Contingency]] (base) · [[Ice Age (10-V-L-IA)|Ice Age]] (10) · [[Legendary Detonation (10-P-L-LD)|Legendary Detonation]] (10) · [[Meteor Explosion (10-V-L-MET)|Meteor Explosion]] (10) · [[Skyfire Rain (10-V-L-SRY)|Skyfire Rain]] (10) · [[Tornado (10-V-M-TRN)|Tornado]] (10) · [[Shattering Fist (9-P-L-SFT)|Shattering Fist]] (9) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10).


---

## Tactical Assessment

Insurance against assassination or surprise: escape, ward and counterattack fire on their own.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
