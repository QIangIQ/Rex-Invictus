---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/illusion
  - source/wmw
aliases:
  - "2nd Tier Spell: Shadow Clone"
  - "Shadow Clone"
  - "2-I-M-SCA"
registry_id: 2-I-M-SCA
attribute_code: "2·Ill·None·None·Touch·8 hours"
incantation: "Hailixiy"
tier: 2
school: Illusion
affinity: I
grade: M
pz_total: 1654.3
pz_quantum: 951.4
t_e: 2.55
updated: 2026-11-28
---

**Shadow Clone** (`2-I-M-SCA`) is a 2nd Tier working of the [[Illusion]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,654 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E 2.55 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Illusion]]
        - **Shadow Clone** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-I-M-SCA` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Ill·None·None·Touch·8 hours` |
| Incantation | *Hailixiy* |
| Affinity | I (Illusion) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Illusion]] |
| Casting time | 1 minute |
| Range | Touch |
| Area | single point or target |
| Duration | 8 hours |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: the ashes of a dead person, consumed |
| Ritual | no |
| Practitioner lineages | Warlock, Wizard |

### Effect

A shadow crawls into a corpse's ashes and grows into a copy of the dead person, with black skin that can be masked with a disguise spell. The copy can stand in for the dead to fake their survival.

### Mechanism

Shadow energy uses the remains as a template and fills out their shape, holding the copy as a semi-living construct.

### Magus World record

| Field | Value |
|---|---|
| Source rank | Magus spell (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 239 |
| Source figures | No figures given in the text. |
| How it was derived or tested | Used to fake a victim's survival. |
| Base working | [[Simulacrum (7-I-M-SML)]] |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Shadow body bound to the ashes | `20 kg effective x 10 Pz/kg` | 200 |
| [upkeep] copy autonomy | `0.05 Pz/s x 28800 s` | 1,440 |
| Pattern cost | `0.01 × Q2 × (1 + 0.50)` | 14.3 |

| Quantity | Value |
|---|---|
| Effect energy | 200 Pz |
| Upkeep energy | 1,440 Pz (0.05 Pz/s) |
| **Total draw** | **1,654 Pz** (2,481.4 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 1.74 |
| Energy-equivalent tier T_E | 2.55 |
| Handling points | 0.50 |
| Grade score | 0.78 → M |

**Handling flags:** consumed material, long cast.

**Assumptions:** Effective mass, cast time and duration chosen; tier set as a rank 1 Magus working (ch 239).

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Shadow Clone (2-I-M-SCA) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Illusion | 5 | `0000000001011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Touch | 15 | `0000000011111` |
| k6 Duration | 8 hours | 8 | `0000000010001` |

### Incantation

Spoken as **Hailixiy** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihailixiy* · T4: *Vihailixiy* · T5: *Tihailixiy* · T6: *Rihailixiy* · T7: *Mihailixiy* · T8: *Nihailixiy* · T9: *Xyihailixiy*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 1→12 3→1 | 3 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 1→9 2→10 3→11 4→12 | 5 |
| k6 Duration | 0→7 4→11 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#66b391`.

![[Shadow Clone (2-I-M-SCA) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Illusion | 0.625 | 0.914 | `#00c5ff` (512 nm eq.) | source grid |
| Duration | 8 hours | 0.474 | 0.963 | `#00ff66` (558 nm eq.) | source grid |
| Range | Touch | 0.882 | 0.792 | `#9b00ff` (435 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.22. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·I·None`; the k4 to k6 lines (None, Touch, 8 hours) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·I·None` |
| Standard spectrometer detection range | 4.07 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 383 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Light, Introspection, 2x Flexibility. The working vector used by [[Recast Tension and Combination Affinity]] is `2c 1d 1F 1G 2h 1J` (2x Light, Life, Potential, Introspection, 2x Flexibility, Stagnancy).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 276 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.74 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 2nd Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIV]] | Lex Voluntatis | Acts on the will of the subject and must leave it a resistance path. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XV]] | Lex Reciprocitatis Moralis | Soul and death work returns consequence on the caster in proportion to use. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Illusion school with aspect lean Light, Introspection, 2x Flexibility. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Illusion]] |
| Affinity | [[Illusion]] (I) |
| Function | [[Summoning and Conjured Creatures]], [[Necromantic and Soul Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Simulacrum (7-I-M-SML)|Simulacrum]] (base) · [[Sentinel Slates (2-C-M-SST)|Sentinel Slates]] (2) · [[Animate Rope (1-T-L-ARI)|Animate Rope]] (1) · [[Hocada Beast (4-C-L-HB)|Hocada Beast]] (4) · [[Shadow Concealment (2-I-L-SCD)|Shadow Concealment]] (2) · [[Shadow Servant (4-C-L-SSW)|Shadow Servant]] (4).


---

## Tactical Assessment

Deception and cover-up; a dead courier or officer can be seen alive long enough to mislead an investigation.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Illusion]] · [[Spell Breakdown Procedure]] · [[Parzival]]
