---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-3
  - spell/evocation
  - source/wmw
aliases:
  - "3rd Tier Spell: Shadow Flames"
  - "Shadow Flames"
  - "3-V-L-SFA"
registry_id: 3-V-L-SFA
attribute_code: "3·Evo·Necrotic·cylinder (10)·60 feet·Up to 1 minute"
incantation: "Lurho-Xewynse"
tier: 3
school: Evocation
affinity: V
grade: L
pz_total: 2421.7
pz_quantum: 2586.2
t_e: 2.93
updated: 2026-11-28
---

**Shadow Flames** (`3-V-L-SFA`) is a 3rd Tier working of the [[Evocation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **2,422 Pz** against a slot quantum of 2,586 Pz, which puts its energy-equivalent tier at T_E 2.93 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 3 Workings]]
      - [[Evocation]]
        - **Shadow Flames** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `3-V-L-SFA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `3·Evo·Necrotic·cylinder (10)·60 feet·Up to 1 minute` |
| Incantation | *Lurho-Xewynse* |
| Affinity | V (Evocation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 3rd Tier |
| School | [[Evocation]] |
| Casting time | 1 action |
| Range | 60 feet |
| Area | cylinder (10) |
| Duration | Up to 1 minute (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Injury | 8d6 necrotic (mean 28) |
| Injury by tier | T3: 8d6 |
| Resistance check | agility; on success: half injury |
| Practitioner lineages | Warlock |

### Effect

A pillar of dark red flame 10 feet in radius and 40 feet high pours down on the target area and can shift to near-pure darkness. The caster can sweep targets into the pillar; Dexterity save for half each round.

### Mechanism

The pillar is mostly darkness energy with a fire fraction; the caster can shift the ratio, which defeats counters keyed to fire.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 2 (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 358 |
| Source figures | other: mainly darkness, not fire; red center can switch to black |
| How it was derived or tested | Evolved by the chip from Latent Fireball; a frost familiar meant to counter fire failed because the spell is mostly darkness. |
| Base working | [[Flame Strike (5-V-L-FSM)]] |
| Consistency pass (2026-11-28) | Priced the same as Flame Strike, two tiers higher, because of a 40 ft column at three exposures. Brought to one step below the tier-scaled Flame Strike figure, inside the rank 2 band. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Necrotic damage over 10 ft radius, 40 ft high | `28 HP x 0.2 Pz/HP x 262.7 m^2 / 0.7 m^2 x 3 triggers, x 0.379 (consistency pass)` | 2,389 |
| Pattern cost | `0.01 × Q3 × (1 + 0.25)` | 32.3 |

| Quantity | Value |
|---|---|
| Effect energy | 2,389 Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **2,422 Pz** (3,632.6 kJ) |
| Slot quantum Q3 | 2,586 Pz |
| Field gain (draw / quantum) | 0.936 |
| Energy-equivalent tier T_E | 2.93 |
| Handling points | 0.25 |
| Grade score | 0.22 → L |

**Handling flags:** concentration.

**Assumptions:** Dimensions, dice and 3 exposures chosen; darkness-dominant composition from ch 358.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadow Flames (3-V-L-SFA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 3 | 3 | `0000000000111` |
| k2 School | Evocation | 4 | `0000000001001` |
| k3 Damage | Necrotic | 6 | `0000000001101` |
| k4 Area | cylinder (10) | 17 | `0000000100011` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | Up to 1 minute | 13 | `0000000011011` |

### Incantation

Spoken as **Lurho-Xewynse** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T4: *Vilurho-Xewynse* · T5: *Tilurho-Xewynse* · T6: *Rilurho-Xewynse* · T7: *Milurho-Xewynse* · T8: *Nilurho-Xewynse* · T9: *Xyilurho-Xewynse*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 1→0 2→1 | 3 |
| k2 School | 0→11 3→1 | 2 |
| k3 Damage | 0→10 2→12 3→0 | 3 |
| k4 Area | 0→9 1→10 5→1 | 3 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 1→8 3→10 4→11 | 4 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#17e891`.

![[Shadow Flames (3-V-L-SFA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 3 | 0.300 | 1.000 | `#8cff00` (610 nm eq.) | source grid |
| Damage | Necrotic | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| School | Evocation | 0.500 | 0.980 | `#00ff8b` (550 nm eq.) | source grid |
| Duration | Up to 1 minute | 0.684 | 0.929 | `#0074ff` (495 nm eq.) | source grid |
| Area | cylinder (10) | 0.472 | 0.985 | `#00ff60` (558 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.959 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.38. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `3·V·Necrotic`; the k4 to k6 lines (cylinder (10), 60 feet, Up to 1 minute) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `3·V·Necrotic` |
| Standard spectrometer detection range | 4.92 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 129 Pz (0.05 × Q3) |
| Counter drawn cold (all six layers) | 259 Pz (0.10 × Q3) |
| Unravel after completion | 259 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is 2x Death, 2x Diminutive and the school lean is Heat, 2x Energy, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1b 2D 2E 2f 1j` (Heat, 2x Death, 2x Diminutive, 2x Energy, Movement).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 404 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 3rd Tier quantum of 2,586 Pz (93.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 3rd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Evocation school with aspect lean Heat, 2x Energy, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 3 Workings]] |
| School | [[Evocation]] |
| Affinity | [[Evocation]] (V) |
| Function | [[Area Destruction]] |
| Element | [[Necrotic Workings]], [[Fire Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Flame Strike (5-V-L-FSM)|Flame Strike]] (base) · [[Phantom Fireball (3-V-M-PFA)|Phantom Fireball]] (3) · [[Clayde's Heat Forcefield (2-V-L-CSHF)|Clayde's Heat Forcefield]] (2) · [[Latent Fireball (2-V-L-LF)|Latent Fireball]] (2) · [[Shadowflame Plague (4-V-L-SPD)|Shadowflame Plague]] (4) · [[Fire Rain Annihilation (5-V-M-FRA)|Fire Rain Annihilation]] (5) · [[Illusory Scepter (5-V-L-ISL)|Illusory Scepter]] (5) · [[Soaring Demonic Phoenix (5-V-L-SDP)|Soaring Demonic Phoenix]] (5) · [[Flaming Undead Aves (6-V-L-FUA)|Flaming Undead Aves]] (6).


---

## Tactical Assessment

Burns through ice and frost defences that would stop real flame; good against fortified positions.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 3 Workings]] · [[Evocation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
