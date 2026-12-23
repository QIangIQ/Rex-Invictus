---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/necromancy
  - source/tfbw
aliases:
  - "5th Tier Spell: Negative Energy Flood"
  - "Negative Energy Flood"
  - "5-N-L-NEF"
registry_id: 5-N-L-NEF
attribute_code: "5·Nec·Necrotic·None·60 feet·Instantaneous"
incantation: "Tourho-’wyn"
tier: 5
school: Necromancy
affinity: N
grade: L
pz_total: 377.6
pz_quantum: 19109.4
t_e: 1.08
updated: 2026-12-23
---

**Negative Energy Flood** (`5-N-L-NEF`) is a 5th Tier working of the [[Necromancy (School)|Necromancy]] school in [[Parzival Thaumaturgy]]. Working reported in [[To Fly on Borrowed Wings]]. Its modelled draw is **378 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 1.08 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Necromancy (School)|Necromancy]]
        - **Negative Energy Flood** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-N-L-NEF` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Nec·Necrotic·None·60 feet·Instantaneous` |
| Incantation | *Tourho-’wyn* |
| Affinity | N (Necromancy) |
| Source | To Fly on Borrowed Wings |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Necromancy (School)\|Necromancy]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation), material focus. Material: a broken bone and a square of black silk |
| Ritual | no |
| Injury | 5d12 necrotic (mean 32.5) |
| Injury by tier | T5: 5d12 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Wizard, Sorcerer |

### Effect

Pours death-aspected field into one creature. A living target takes 5d12 necrotic injury, half if its constitution holds, and a person killed by it rises as a zombie. An undead target is strengthened instead.

### Mechanism

The flood runs against the life aspect of the body and cancels it organ by organ. Undead matter has no life aspect to cancel and takes the same flow as fuel.

### To Fly on Borrowed Wings record

| Field | Value |
|---|---|
| Reported name | Negative Energy Flood |
| Reported circle | 5th Circle |
| Chapters | 39 |
| Use | [[Leopold von Asmuth]] aims it at Fritz Haber in Paris; [[Gabriel Jagdfeld]] steps into it. |
| Rules reference | D&D 5e, Xanathar's Guide to Everything: 5th-level necromancy, 60 feet, V M, 5d12 necrotic. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| necrotic flood, 32.5 injury, one target | `32.5*0.20*1.0` | 6.5 |
| reanimation bond (if the target dies) | `0.05 Pz/s*3600 s (1 h reference)` | 180 |
| Pattern cost | `0.01 × Q5 × (1 + 0.00)` | 191 |

| Quantity | Value |
|---|---|
| Effect energy | 186 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **378 Pz** (566.4 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 0.0198 |
| Energy-equivalent tier T_E | 1.08 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Average 5d12 = 32.5; whole-body delivery to one target. Reanimation is booked as in [[Finger of Death (7-N-L-FDN)|Finger of Death]], assuming the target dies. Standard range is kept; in the text it is delivered by touch.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Negative Energy Flood (5-N-L-NEF) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Tourho-’wyn** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritourho-’wyn* · T7: *Mitourho-’wyn* · T8: *Nitourho-’wyn* · T9: *Xyitourho-’wyn*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#2ea1a8`.

![[Negative Energy Flood (5-N-L-NEF) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.969 | `#0017ff` (475 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.882 | `#ff0028` (700 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.996 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.58. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·N·Necrotic`; the k4 to k6 lines (None, 60 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·N·Necrotic` |
| Standard spectrometer detection range | 1.94 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 955 Pz (0.05 × Q5) |
| Counter drawn cold (all six layers) | 1,911 Pz (0.10 × Q5) |
| Unravel after completion | 1,911 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1C 4D 2E` (Within, Dark, 4x Death, 2x Diminutive).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 62.9 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 5th Tier quantum of 19,109 Pz (2.0% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Necromancy (School)\|Necromancy]] |
| Affinity | [[Necromancy (School)\|Necromancy]] (N) |
| Function | [[Precision Strikes]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Blight (4-N-L-BLG)|Blight]] (4) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Harm (6-N-L-HRM)|Harm]] (6) · [[Finger of Death (7-N-L-FDN)|Finger of Death]] (7) · [[Life Absorption (3-N-L-LA)|Life Absorption]] (3) · [[Vampiric Touch (3-N-L-VT)|Vampiric Touch]] (3) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4).


---

## Tactical Assessment

An execution at arm's length or across a room. A protective amulet can take part of the flow before it breaks, and that share is enough to keep a strong man alive.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Necromancy (School)|Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
