---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/conjuration
  - source/wmw
aliases:
  - "3rd Tier Spell: Fog Giant"
  - "Fog Giant"
  - "3-C-M-FG"
registry_id: 3-C-M-FG
attribute_code: "3·Con·None·None·60 feet·Up to 10 minutes"
incantation: "Lewynly"
tier: 3
school: Conjuration
affinity: C
grade: M
pz_total: 1254.9
pz_quantum: 2586.2
t_e: 2.28
updated: 2026-11-28
---

**Fog Giant** (`3-C-M-FG`) is a 3rd Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,255 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 2.28 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Conjuration]]
        - **Fog Giant** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-C-M-FG` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Con·None·None·60 feet·Up to 10 minutes` |
| Incantation | *Lewynly* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Conjuration]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard |

### Effect

The caster, often joined by allied Magi, calls up a huge elemental genie with a swirling fog lower body and a muscular upper body. It obeys orders to attack; if it is destroyed, the linked casters are struck down too.

### Mechanism

Condensed fog is given a humanoid structure and animated; linked casters feed starlight-like threads of spiritual force into it.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (combined casting by Fog Giant guild Magi) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 337, 338, 341 |
| Source figures | other: several Magi linked to the summon; when it was destroyed they collapsed |
| How it was derived or tested | Leylin broke it with Scorching Touch; he judged the guild's body-to-element fusion a dead end because the body is where spiritual force is stored (ch 338). |
| Base working | [[Conjure Elemental (5-C-M-CEN)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Fog body | `1000 kg x 1 Pz/kg` | 1,000 |
| Hill-sized fist blows | `0.5 x 5000 kg x (10 m/s)^2 / 1500` | 167 |
| [upkeep] genie autonomy | `0.05 Pz/s x 600 s` | 30.0 |
| Pattern cost | `0.01 × Q3 × (1 + 1.25)` | 58.2 |

| Quantity | Value |
|---|---|
| Effect energy | 1,167 Pz |
| Upkeep energy | 30.0 Pz (0.05 Pz/s) |
| **Total draw** | **1,255 Pz** (1,882.3 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.485 |
| Energy-equivalent tier T_E | 2.28 |
| Handling points | 1.25 |
| Grade score | 0.89 → M |

**Handling flags:** concentration, fragile.

**Assumptions:** Body mass, blow mass and speed (10 blows of 500 kg at 10 m/s combined) and duration chosen. Fog matter costed as inert fluid.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Fog Giant (3-C-M-FG) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Lewynly** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilewynly* · T5: *Tilewynly* · T6: *Rilewynly* · T7: *Milewynly* · T8: *Nilewynly* · T9: *Xyilewynly*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#6da37a`.

![[Fog Giant (3-C-M-FG) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.985 | `#ff8300` (662 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.887 | `#1e00ff` (463 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.959 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.10. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·C·None`; the k4 to k6 lines (None, 60 feet, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·C·None` |
| Standard spectrometer detection range | 3.54 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 265 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 209 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (48.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XI]] | Lex Consequentiae | Breaks under injury or interruption; a broken cast can misfire. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Concealment and Illusion]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Conjure Elemental (5-C-M-CEN)|Conjure Elemental]] (base) · [[Misted Leap (2-C-L-ML)|Misted Leap]] (2) · [[Illusory Terror (3-I-L-IT)|Illusory Terror]] (3) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4) · [[Dream of the Blue Veil (7-C-M-DBV)|Dream of the Blue Veil]] (7) · [[Flames of Rebirth (3-C-L-FR)|Flames of Rebirth]] (3) · [[Gushing Dark Springs (3-C-L-GDS)|Gushing Dark Springs]] (3).


---

## Tactical Assessment

A siege elemental that a guild can field together; its weakness is the shared link, which a strong strike turns into a mass casualty for the casters.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
