---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-7
  - spell/evocation
  - source/wmw
aliases:
  - "7th Tier Spell: Sun Scorching Nirvana"
  - "Sun Scorching Nirvana"
  - "7-V-L-SSNS"
registry_id: 7-V-L-SSNS
attribute_code: "7·Evo·Fire·sphere (60)·500 feet·Instantaneous"
incantation: "Muire-Sisin"
tier: 7
school: Evocation
affinity: V
grade: L
pz_total: 132056.0
pz_quantum: 141200.1
t_e: 6.93
updated: 2026-11-28
---

**Sun Scorching Nirvana** (`7-V-L-SSNS`) is a 7th Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **132,056 Pz** against a slot quantum of 141,200 Pz, which puts its energy-equivalent tier at T_E 6.93 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 7 Workings]]
      - [[Evocation]]
        - **Sun Scorching Nirvana** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `7-V-L-SSNS` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `7·Evo·Fire·sphere (60)·500 feet·Instantaneous` |
| Incantation | *Muire-Sisin* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 7th Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 500 feet |
| Area | sphere (60) |
| Duration | Instantaneous |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: one Sun's Child bloodline imprint, which the spell consumes |
| Ritual | no |
| Injury | 20d10 fire (mean 110) |
| Injury by tier | T7: 20d10 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Sorcerer, Warlock |

### Effect

A golden sun of boiling heat appears at a point within range and bursts. Each creature within 60 feet makes a Constitution resistance check, taking 20d10 fire damage on a failure or half on a success, and fires spread far beyond. Cast on oneself, the heat can burn foreign soul and spirit imprints out of absorbed blood at heavy cost to the body.

### Mechanism

A stored bloodline imprint of the ancient Sun's Child replays that being's attack through the caster's field, raising a small sun whose heat begins to carry the weight of a law of fire.

### Magus World record

| Field | Value |
|---|---|
| Source rank | peak rank 6 (released through a bloodline imprint) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 599, 617 |
| Source figures | cost: one Sun's Child bloodline imprint |
| How it was derived or tested | Each imprint was estimated by the chip at two all-out attacks of the ancient Sun's Child (ch 581/583). Used as a purification tool inside a 10,000-run simulated plan with 90% predicted success; chip logged progress 80%, 95%, 99% and reported 45% damage to the host body. |
| Base working | [[Sunburst (8-V-L-SNBB)]] |
| Consistency pass (2026-11-28) | Cost 3.6 times Sunburst, a tier higher. Brought level with Sunburst; the bloodline imprint pays for it, not the reservoir. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Golden sun burst, sphere 60 ft | `110 HP * 0.7 Pz/HP * (4*pi*(18.288 m)^2 = 4202.8 m^2) / 0.7 m^2, x 0.281 (consistency pass)` | 129,938 |
| Pattern cost | `0.01 × Q7 × (1 + 0.50)` | 2,118 |

| Quantity | Value |
|---|---|
| Effect energy | 129,938 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **132,056 Pz** (198,084.0 kJ) |
| Slot quantum Q7 | 141,200 Pz |
| Field gain (draw / quantum) | 0.935 |
| Energy-equivalent tier T_E | 6.93 |
| Handling points | 0.50 |
| Grade score | 0.47 → L |

**Handling flags:** costly material, consumed material.

**Assumptions:** Radius, range and dice are chosen, with the large fires across Sky City treated as secondary burning beyond the core. The source rates each imprint at about two all-out attacks of the ancient Sun's Child; self-use cost 45% damage to the host body.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Sun Scorching Nirvana (7-V-L-SSNS) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 7 | 7 | `0000000001111` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Fire | 3 | `0000000000111` |
| k4 Area | sphere (60) | 35 | `0000001000111` |
| k5 Range | 500 feet | 8 | `0000000010001` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Muire-Sisin** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T8: *Nimuire-Sisin* · T9: *Xyimuire-Sisin*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 3→2 | 4 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 1→11 2→12 | 3 |
| k4 Area | 0→9 1→10 2→11 6→2 | 4 |
| k5 Range | 0→8 4→12 | 2 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#689383`.

![[Sun Scorching Nirvana (7-V-L-SSNS) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 7 | 0.700 | 1.000 | `#005eff` (490 nm eq.) | source grid |
| Damage | Fire | 0.286 | 0.918 | `#9cff00` (614 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.783 | `#ff0028` (700 nm eq.) | source grid |
| Area | sphere (60) | 0.972 | 0.964 | `#ff00e5` (408 nm eq.) | source grid |
| Range | 500 feet | 0.471 | 0.974 | `#00ff60` (559 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 5.12. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `7·V·Fire`; the k4 to k6 lines (sphere (60), 500 feet, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `7·V·Fire` |
| Standard spectrometer detection range | 36.34 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 7,060 Pz (0.05 × Q7) |
| Counter drawn cold (all six layers) | 14,120 Pz (0.10 × Q7) |
| Unravel after completion | 14,120 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Heat, Light, Energy, Movement and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `2b 1c 3f 2j` (2x Heat, Light, 3x Energy, 2x Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 22,009 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 7th Tier quantum of 141,200 Pz (93.5% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 7th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 7 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Sunburst (8-V-L-SNBB)|Sunburst]] (base) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Meteor Explosion (10-V-L-MET)|Meteor Explosion]] (10) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Skyfire Rain (10-V-L-SRY)|Skyfire Rain]] (10) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3).


---

## Tactical Assessment

A strategic strike that can ruin a floating city or fortified island, as the source shows. Its self-use as a purifier means it doubles as a decontamination tool for absorbed foreign blood at great risk.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 7 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
