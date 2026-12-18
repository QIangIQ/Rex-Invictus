---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-6
  - spell/necromancy
  - source/wmw
aliases:
  - "6th Tier Spell: Devour"
  - "Devour"
  - "6-N-L-DVR"
registry_id: 6-N-L-DVR
attribute_code: "6·Nec·Necrotic·None·Touch·Instantaneous"
incantation: "Rourho-’lix"
tier: 6
school: Necromancy
affinity: N
grade: L
pz_total: 3524.9
pz_quantum: 51944.6
t_e: 3.31
updated: 2026-11-28
---

**Devour** (`6-N-L-DVR`) is a 6th Tier working of the [[Necromancy]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **3,525 Pz** against a slot quantum of 51,945 Pz, which puts its energy-equivalent tier at T_E 3.31 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 6 Workings]]
      - [[Necromancy]]
        - **Devour** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `6-N-L-DVR` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `6·Nec·Necrotic·None·Touch·Instantaneous` |
| Incantation | *Rourho-’lix* |
| Affinity | N (Necromancy) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 6th Tier |
| School | [[Necromancy]] |
| Casting time | 1 action |
| Range | Touch |
| Area | single point or target |
| Duration | Instantaneous |
| Components | spoken (incantation) |
| Ritual | no |
| Injury | 10d10 necrotic (mean 55) |
| Injury by tier | T6: 10d10 |
| Resistance check | constitution; on success: half injury |
| Delivery | aimed melee working |
| Practitioner lineages | Warlock |

### Effect

The caster's serpent form opens a black hole in its mouth and bites one creature, energy attack or object within reach. A creature takes 10d10 necrotic damage and loses the bitten flesh; incoming energy attacks are swallowed. The caster digests what it takes over the following days, gaining strength, spiritual force and soul force at about 92.6% efficiency.

### Mechanism

A bloodline mouth field that opens onto a sink, pulling flesh, blood and energy inside, where they are broken down and rebuilt into the caster's own power. After rank 6 it can break down law-bearing and divine energy too.

### Magus World record

| Field | Value |
|---|---|
| Source rank | Kemoyin Serpent Emperor ability, upgraded at rank 6 (Targaryen) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 631, 662, 663, 758, 760, 781, 900, 936, 948, 1040, 1163 |
| Source figures | range: touch; success rate: absorption efficiency 92.6%; other: May inherit absorbed bloodline power; after rank 6 can digest any energy, even law-powered; Strength +0.001 from a later meal |
| How it was derived or tested | Measured at 92.6% efficiency vs Fireplume's 87.8%; rank 6 Monarch flesh gave Vit 176.9, Spiritual force 2003.5 and Half Moon soul force 200. Chip measured yields per kill and conversion loss (more than tenfold lower than gods' divinity gains). |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Devouring bite on one target | `55 HP * 0.2 Pz/HP * F 0.5` | 5.5 |
| Digesting about 200 kg of flesh into the caster's pattern | `10 Pz/kg * 200 kg` | 2,000 |
| Swallowing an energy attack (about 1000 degrees, rank 5 band) | `1000 degrees * 1 Pz/degree` | 1,000 |
| Pattern cost | `0.01 × Q6 × (1 + 0.00)` | 519 |

| Quantity | Value |
|---|---|
| Effect energy | 3,006 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **3,525 Pz** (5,287.4 kJ) |
| Slot quantum Q6 | 51,945 Pz |
| Field gain (draw / quantum) | 0.0679 |
| Energy-equivalent tier T_E | 3.31 |
| Handling points | 0.00 |
| Grade score | -1.00 → L |

**Handling flags:** none.

**Assumptions:** Tier taken from rank 5, where the source first names it a rank 5 innate skill. Bite dice, digested mass and the swallowed-attack figure are chosen; the source gives 92.6% absorption efficiency against Fireplume's 87.8%.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Devour (6-N-L-DVR) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 6 | 6 | `0000000001101` |
| k2 School | Necromancy | 6 | `0000000001101` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Touch | 15 | `0000000011111` |
| k6 Duration | Instantaneous | 9 | `0000000010011` |

### Incantation

Spoken as **Rourho-’lix** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T7: *Mirourho-’lix* · T8: *Nirourho-’lix* · T9: *Xyirourho-’lix*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 3→2 | 3 |
| k2 School | 0→11 2→0 3→1 | 3 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 3→11 4→12 | 5 |
| k6 Duration | 0→7 1→8 4→11 | 3 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#4b6bc1`.

![[Devour (6-N-L-DVR) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 6 | 0.600 | 1.000 | `#00ebff` (520 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.995 | `#00ff8b` (550 nm eq.) | source grid |
| School | Necromancy | 0.750 | 0.989 | `#0017ff` (475 nm eq.) | source grid |
| Duration | Instantaneous | 0.000 | 0.835 | `#ff0028` (700 nm eq.) | source grid |
| Range | Touch | 0.882 | 0.961 | `#9b00ff` (435 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.55. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `6·N·Necrotic`; the k4 to k6 lines (None, Touch, Instantaneous) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `6·N·Necrotic` |
| Standard spectrometer detection range | 5.94 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 2,597 Pz (0.05 × Q6) |
| Counter drawn cold (all six layers) | 5,194 Pz (0.10 × Q6) |
| Unravel after completion | 5,194 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Within, Dark, 2x Death. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1C 4D 2E` (Within, Dark, 4x Death, 2x Diminutive).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 587 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 6th Tier quantum of 51,945 Pz (6.8% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 6th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Necromancy school with aspect lean Within, Dark, 2x Death. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 6 Workings]] |
| School | [[Necromancy]] |
| Affinity | [[Necromancy]] (N) |
| Function | [[Precision Strikes]] |
| Element | [[Necrotic Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Life Absorption (3-N-L-LA)|Life Absorption]] (3) · [[Hands of Corrosion (2-N-L-HC)|Hands of Corrosion]] (2) · [[Ophidian Gnaw (4-C-L-OG)|Ophidian Gnaw]] (4) · [[Cage of Gluttony (5-N-L-CG)|Cage of Gluttony]] (5) · [[Umbra's Hand (1-N-L-USH)|Umbra's Hand]] (1) · [[Shadow Ball (2-V-L-SBA)|Shadow Ball]] (2) · [[Wilting Domain (4-N-L-WDL)|Wilting Domain]] (4) · [[Blood Flame (5-V-L-BF)|Blood Flame]] (5).


---

## Tactical Assessment

An answer to beam and lightning attacks and a way to turn defeated demigods and monsters into strength. It is the reason a long fight against this caster tends to favour him.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 6 Workings]] · [[Necromancy]] · [[Spell Breakdown Procedure]] · [[Parzival]]
