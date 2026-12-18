---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-5
  - spell/necromancy
  - source/wmw
aliases:
  - "5th Tier Spell: Cage of Gluttony"
  - "Cage of Gluttony"
  - "5-N-L-CG"
registry_id: 5-N-L-CG
attribute_code: "5·Nec·Necrotic·sphere (30)·Self·Up to 1 minute"
incantation: "Tourho-Sorporse"
tier: 5
school: Necromancy
affinity: N
grade: L
pz_total: 20084.3
pz_quantum: 19109.4
t_e: 5.05
updated: 2026-11-28
---

**Cage of Gluttony** (`5-N-L-CG`) is a 5th Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **20,084 Pz** against a slot quantum of 19,109 Pz, which puts its energy-equivalent tier at T_E 5.05 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 5 Workings]]
      - [[Necromancy]]
        - **Cage of Gluttony** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `5-N-L-CG` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `5·Nec·Necrotic·sphere (30)·Self·Up to 1 minute` |
| Incantation | *Tourho-Sorporse* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 5th Tier |
| School | [[Necromancy]] |
| Casting time | 1 action |
| Range | Self |
| Area | sphere (30) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 4d10 necrotic (mean 22) |
| Injury by tier | T5: 4d10 |
| Resistance check | constitution; on success: half injury |
| Practitioner lineages | Warlock |

### Effect

A black fog fills a 30-foot radius around the caster and countless mouths with ivory teeth form inside it to gnaw at everything trapped there. A creature that starts its turn in the fog makes a Constitution resistance check, taking 4d10 necrotic damage on a failure or half on a success, and cannot leave the fog without breaking its formation.

### Mechanism

A formation from another realm's power system, inherited through a gluttony imprint: the fog holds a closed region and the teeth inside strip flesh and energy from whatever it contains, feeding the caster.

### Magus World record

| Field | Value |
|---|---|
| Source rank | Arcane Art (Quicksand gluttony imprint) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 484 |
| Source figures | no figures given |
| How it was derived or tested | Observed only; linked to the gluttony imprint that purifies a bloodline by devouring. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Gnawing mouths in the fog, sphere 30 ft | `22 HP * 0.2 Pz/HP * (4*pi*(9.144 m)^2 = 1050.7 m^2) / 0.7 m^2 * 3 triggers` | 19,813 |
| Dark fog body (about 32 kg) | `1 Pz/kg * 32 kg` | 32.0 |
| Pattern cost | `0.01 × Q5 × (1 + 0.25)` | 239 |

| Quantity | Value |
|---|---|
| Effect energy | 19,845 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **20,084 Pz** (30,126.4 kJ) |
| Slot quantum Q5 | 19,109 Pz |
| Field gain (draw / quantum) | 1.05 |
| Energy-equivalent tier T_E | 5.05 |
| Handling points | 0.25 |
| Grade score | 0.27 → L |

**Handling flags:** concentration.

**Assumptions:** The source names it an Arcane Art and links it to a Morning Star domain fragment, so Tier 5 is assumed. Radius, dice and three triggers are chosen; the text shows a Scale Shield close to breaking within minutes under it.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Cage of Gluttony (5-N-L-CG) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 5 | 5 | `0000000001011` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | sphere (30) | 31 | `0000000111111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Tourho-Sorporse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T6: *Ritourho-Sorporse* · T7: *Mitourho-Sorporse* · T8: *Nitourho-Sorporse* · T9: *Xyitourho-Sorporse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 3→2 | 3 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 1→10 2→11 3→12 4→0 5→1 | 6 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#147cd7`.

![[Cage of Gluttony (5-N-L-CG) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 5 | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 1.000 | `#00ff8b` (550 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.969 | `#0017ff` (475 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.983 | `#0074ff` (495 nm eq.) | source grid |
| Area | sphere (30) | 0.861 | 0.937 | `#8000ff` (442 nm eq.) | source grid |
| Range | Self | 0.706 | 0.979 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 4.30. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `5·N·Necrotic`; the k4 to k6 lines (sphere (30), Self, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `5·N·Necrotic` |
| Standard spectrometer detection range | 14.17 km (r = 1 km × √(E/100 Pz)) |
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
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 3,347 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.05 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 5th Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 5th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 5 Workings]] |
| School | [[Necromancy]] |
| Affinity | [[Necromancy]] (N) |
| Function | [[Walls and Barriers]], [[Area Destruction]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Wilting Domain (4-N-L-WDL)|Wilting Domain]] (4) · [[Stormwall (4-V-L-STRM)|Stormwall]] (4) · [[Shadow Flames (3-V-L-SFA)|Shadow Flames]] (3) · [[Devour (6-N-L-DVR)|Devour]] (6) · [[Berserk Lightning Prison (5-V-H-BLP)|Berserk Lightning Prison]] (5) · [[Booming Thunderclap (5-V-L-BTO)|Booming Thunderclap]] (5) · [[Chains of Dreams (5-E-L-CDA)|Chains of Dreams]] (5) · [[Corrosion (5-T-L-CRR)|Corrosion]] (5).


---

## Tactical Assessment

A close-range trap that grinds down shields and armour over time. It suits ambushes in corridors and bunkers, where targets cannot simply walk out of the fog.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 5 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
