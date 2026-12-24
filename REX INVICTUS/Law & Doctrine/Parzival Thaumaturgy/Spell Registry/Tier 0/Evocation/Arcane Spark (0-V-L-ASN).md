---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-0
  - spell/evocation
  - source/tfbw
aliases:
  - "Cantrip Spell: Arcane Spark"
  - "Arcane Spark"
  - "0-V-L-ASN"
registry_id: 0-V-L-ASN
attribute_code: "0·Evo·None·None·Touch·Instantaneous"
incantation: "Culix"
tier: 0
school: Evocation
affinity: V
grade: L
pz_total: 1.3
pz_quantum: 128.8
t_e: -4.57
updated: 2026-12-23
---

**Arcane Spark** (`0-V-L-ASN`) is a Cantrip (Tier 0) working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Working reported in [[To Fly on Borrowed Wings]]. Its modelled draw is **1.3 Pz** against a slot quantum of 129 Pz, which puts its energy-equivalent tier at T_E -4.57 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 0 Workings]]
      - [[Evocation]]
        - **Arcane Spark** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `0-V-L-ASN` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `0·Evo·None·None·Touch·Instantaneous` |
| Incantation | *Culix* |
| Affinity | V (Evocation) |
| Source | To Fly on Borrowed Wings |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | Cantrip (Tier 0) |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | Touch |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: a chip of Luminite or any mana crystal, scrap grade is enough |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Lights one small white spark at the end of a path cut into a crystal chip. A chip cut with several paths shows the same spark at the end of each one in the same instant, because it is a single spark in several places. A knock on the chip sets it off with no caster present.

### Mechanism

The cut paths give one discharge several exits. The field holds a single event across all of them, so there is no delay between the points for a timing error to live in.

### To Fly on Borrowed Wings record

| Field | Value |
|---|---|
| Reported name | Arcane Spark |
| Reported circle | Cantrip |
| Chapters | 13, 14 |
| Use | Taught to first-term students at the Imperial Arcane Institute. [[Eugenia von Seeckt]] cuts the first fuse chip; [[Gabriel Jagdfeld]] produces the effect with no chip and no lesson, and the System disputes that it was a cantrip. |
| Rules reference | None found. No D&D spell of this name turned up, so the story text is the only source. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| six visible sparks, 10 J each | `6*10/1500` | 0.04 |
| Pattern cost | `0.01 × Q0 × (1 + 0.00)` | 1.3 |

| Quantity | Value |
|---|---|
| Effect energy | 0.04 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1.3 Pz** (2.0 kJ) |
| Slot quantum Q0 | 129 Pz |
| Field gain (draw / quantum) | 0.0103 |
| Energy-equivalent tier T_E | -4.57 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Six paths, as in the fuse chip; 10 J per spark is a registry estimate for a point of light that is visible in a lit room and does no injury.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Arcane Spark (0-V-L-ASN) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 0 | 0 | `0000000000001` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Touch | 15 | `0000000011111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Culix** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T1: *Siculix* · T2: *Hiculix* · T3: *Liculix* · T4: *Viculix* · T5: *Ticulix* · T6: *Riculix* · T7: *Miculix* · T8: *Niculix* · T9: *Xyiculix*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 | 1 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 3→11 4→12 | 5 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#ac3f69`.

![[Arcane Spark (0-V-L-ASN) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 0 | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.882 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 1.000 | `#ff0028` (700 nm eq.) | source grid |
| Range | Touch | 0.882 | 0.678 | `#9b00ff` (435 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 0.12. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `0·V·None`; the k4 to k6 lines (None, Touch, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `0·V·None` |
| Standard spectrometer detection range | 0.12 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 0.221 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the Cantrip (Tier 0) quantum of 129 Pz (1.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at Cantrip (Tier 0) up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 0 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Linking and Triggers]], [[Light and Radiance]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Dancing Lights (0-V-L-DL)|Dancing Lights]] (0) · [[Flare (0-V-L-FLR)|Flare]] (0) · [[Light (0-V-L-LGH)|Light]] (0) · [[Lightning Lure (0-V-L-LLH)|Lightning Lure]] (0) · [[Magelight (0-V-L-MGL)|Magelight]] (0) · [[Sacred Flame (0-V-L-SF)|Sacred Flame]] (0) · [[Faerie Fire (1-V-L-FF)|Faerie Fire]] (1) · [[Guiding Bolt (1-V-L-GB)|Guiding Bolt]] (1).


---

## Tactical Assessment

Its value is in the timing. A six-path chip fires the rim of a shaped charge at six points at once, which is the detonation fuse of the Hollow Charge Anti-Tank Round.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 0 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
