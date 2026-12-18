---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-4
  - spell/enchantment
  - source/wmw
aliases:
  - "4th Tier Spell: Crimson Throne"
  - "Crimson Throne"
  - "4-E-L-CTI"
registry_id: 4-E-L-CTI
attribute_code: "4·Enc·None·sphere (30)·Self·Up to 10 minutes"
incantation: "Vo’-Sorporly"
tier: 4
school: Enchantment
affinity: E
grade: L
pz_total: 328.9
pz_quantum: 7029.9
t_e: 0.94
updated: 2026-11-28
---

**Crimson Throne** (`4-E-L-CTI`) is a 4th Tier working of the [[Enchantment]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **329 Pz** against a slot quantum of 7,030 Pz, which puts its energy-equivalent tier at T_E 0.94 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 4 Workings]]
      - [[Enchantment]]
        - **Crimson Throne** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `4-E-L-CTI` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `4·Enc·None·sphere (30)·Self·Up to 10 minutes` |
| Incantation | *Vo’-Sorporly* |
| Affinity | E (Enchantment) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 4th Tier |
| School | [[Enchantment]] |
| Casting time | 1 action |
| Range | Self |
| Area | sphere (30) |
| Duration | Up to 10 minutes (concentration) |
| Components | spoken (incantation), somatic (glyph kata) |
| Ritual | no |
| Practitioner lineages | Wizard, Sorcerer, Warlock |

### Effect

An illusory blood-red throne rises behind the caster and spreads a partial domain in a 30-foot radius. Allies in the area gain a crimson aura that raises their combat power by one step and frees them from suppression or pressure effects for the duration.

### Mechanism

An incomplete domain: the caster imposes a small region in which their own field law overrides outside pressure, and allies inside are tuned to it so their auras rise and external suppression cannot take hold.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 3 partial domain (Toram) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 449 |
| Source figures | other: incomplete domain |
| How it was derived or tested | The chip recorded it; rule drawn: an incomplete domain is a rank 3 trait and completing it means Morning Star. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Aura amplification of three allies against domain pressure (ward model, about 150 degrees of suppression cancelled) | `0.20 Pz * 200 suppression units * 3 allies, rounded to 150 degrees equivalent` | 150 |
| Illusory throne image above the caster | `instant info/image formation` | 1.0 |
| [upkeep] partial domain hold, 3 allies at 0.05 Pz/s each | `0.15 Pz/s * 600 s` | 90.0 |
| Pattern cost | `0.01 × Q4 × (1 + 0.25)` | 87.9 |

| Quantity | Value |
|---|---|
| Effect energy | 151 Pz |
| Upkeep energy | 90.0 Pz (0.15 Pz/s) |
| **Total draw** | **329 Pz** (493.3 kJ) |
| Slot quantum Q4 | 7,030 Pz |
| Field gain (draw / quantum) | 0.0468 |
| Energy-equivalent tier T_E | 0.94 |
| Handling points | 0.25 |
| Grade score | -0.75 → L |

**Handling flags:** concentration.

**Assumptions:** The source gives no figures. Radius, duration and the 150 Pz absorption figure are chosen; upkeep 0.05 Pz/s per ally is an assumed domain-hold rate above the plain enchantment rate because it counters outside pressure.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Crimson Throne (4-E-L-CTI) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 4 | 4 | `0000000001001` |
| k2 School | Enchantment | 3 | `0000000000111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | sphere (30) | 31 | `0000000111111` |
| k5 Range | Self | 12 | `0000000011001` |
| k6 Duration | Up to 10 minutes | 15 | `0000000011111` |

### Incantation

Spoken as **Vo’-Sorporly** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T5: *Tivo’-Sorporly* · T6: *Rivo’-Sorporly* · T7: *Mivo’-Sorporly* · T8: *Nivo’-Sorporly* · T9: *Xyivo’-Sorporly*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 3→2 | 2 |
| k2 School | 0→11 1→12 2→0 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 1→10 2→11 3→12 4→0 5→1 | 6 |
| k5 Range | 0→8 3→11 4→12 | 3 |
| k6 Duration | 0→7 1→8 2→9 3→10 4→11 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#247c94`.

![[Crimson Throne (4-E-L-CTI) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 4 | 0.400 | 1.000 | `#00ff00` (580 nm eq.) | source grid |
| School | Enchantment | 0.375 | 1.000 | `#20ff00` (588 nm eq.) | source grid |
| Duration | Up to 10 minutes | 0.789 | 0.927 | `#1e00ff` (463 nm eq.) | source grid |
| Area | sphere (30) | 0.861 | 0.899 | `#8000ff` (442 nm eq.) | source grid |
| Range | Self | 0.706 | 0.954 | `#0058ff` (488 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 2.52. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `4·E·None`; the k4 to k6 lines (sphere (30), Self, Up to 10 minutes) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `4·E·None` |
| Standard spectrometer detection range | 1.81 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 351 Pz (0.05 × Q4) |
| Counter drawn cold (all six layers) | 703 Pz (0.10 × Q4) |
| Unravel after completion | 721 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Within, Introspection, Flexibility, Hope. The working vector used by [[Recast Tension and Combination Affinity]] is `1A 1c 1d 1F 1G 1h 1i 1J` (Within, Light, Life, Potential, Introspection, Flexibility, Hope, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 54.8 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 4th Tier quantum of 7,030 Pz (4.7% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-IV]] | Lex Persistens Ontologica | Held by the caster's attention; the effect ceases without that support. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-V]] | Lex Interactionis | Can be resisted by the target; a large gap in Divine Power or a direct counter-affinity removes that chance. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 4th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Enchantment school with aspect lean Within, Introspection, Flexibility, Hope. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 4 Workings]] |
| School | [[Enchantment]] |
| Affinity | [[Enchantment]] (E) |
| Function | [[Negation and Counterspell]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Intimidating Gaze (4-E-L-IG)|Intimidating Gaze]] (4) · [[Hocada Beast (4-C-L-HB)|Hocada Beast]] (4) · [[Annihilation (4-E-L-ANN)|Annihilation]] (4) · [[Battle Chain (2-C-L-BCT)|Battle Chain]] (2) · [[Chains of Dreams (5-E-L-CDA)|Chains of Dreams]] (5) · [[Aurora Beam (4-V-L-ABR)|Aurora Beam]] (4) · [[Darkness Crunch (4-V-L-DC)|Darkness Crunch]] (4).


---

## Tactical Assessment

A command-unit amplifier that lets a small team keep fighting inside a hostile domain or a suppression field laid by a demigod. In modern warfare it reads as an area morale and counter-jamming effect around a squad leader.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 4 Workings]] · [[Enchantment]] · [[Spell Breakdown Procedure]] · [[Parzival]]
