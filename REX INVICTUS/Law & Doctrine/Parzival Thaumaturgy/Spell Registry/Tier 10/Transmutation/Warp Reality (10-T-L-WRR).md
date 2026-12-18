---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-10
  - spell/transmutation
  - source/wmw
aliases:
  - "10th Tier Spell: Warp Reality"
  - "Warp Reality"
  - "10-T-L-WRR"
registry_id: 10-T-L-WRR
attribute_code: "10·Tra·None·None·Sight (limited by divine rank)·permanent"
incantation: "Zyiebelbi"
tier: 10
school: Transmutation
affinity: T
grade: L
pz_total: 1038794.2
pz_quantum: 2836079.4
t_e: 9.00
updated: 2026-11-28
---

**Warp Reality** (`10-T-L-WRR`) is a 10th Tier working of the [[Transmutation]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1.04 MPz Pz** against a slot quantum of 2.84 MPz Pz, which puts its energy-equivalent tier at T_E 9.00 and its handling grade at **Low**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 10 Workings]]
      - [[Transmutation]]
        - **Warp Reality** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `10-T-L-WRR` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `10·Tra·None·None·Sight (limited by divine rank)·permanent` |
| Incantation | *Zyiebelbi* |
| Affinity | T (Transmutation) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 10th Tier |
| School | [[Transmutation]] |
| Casting time | 1 action |
| Range | Sight (limited by divine rank) |
| Area | single point or target |
| Duration | permanent |
| Components | spoken (incantation) |
| Ritual | no |
| Practitioner lineages | Warlock |

### Effect

Spends divine force to change the laws of reality within the user's reach on any plane, for example rewriting a person's innate talent.

### Mechanism

The field edits local law and, in the example, the pattern of one soul.

### Magus World record

| Field | Value |
|---|---|
| Source rank | divine ability (true god) (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 1126, 1144, 1166 |
| Source figures | range: limited by divine rank; cost: divine force; other: works in planes, hells, the Abyss and hostile kingdoms |
| How it was derived or tested | Readout given by chip at ascension to divine rank 8. |
| Base working | [[Wish (9-C-L-WSH)]] |
| Consistency pass (2026-11-28) | Cost a tenth of Wish a tier lower. Brought level with Wish; divine force pays for it. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| soul rewrite (talent example) | `1e4 Pz x (10 - 3), x 14.4 (consistency pass)` | 1.01 MPz |
| Pattern cost | `0.01 × Q10 × (1 + 0.00)` | 28,361 |

| Quantity | Value |
|---|---|
| Effect energy | 1.01 MPz Pz |
| Upkeep energy | 0 Pz (0 Pz/s) |
| **Total draw** | **1.04 MPz Pz** (1,558,191.3 kJ) |
| Slot quantum Q10 | 2.84 MPz Pz |
| Field gain (draw / quantum) | 0.366 |
| Energy-equivalent tier T_E | 9.00 |
| Handling points | 0.00 |
| Grade score | -0.50 → L |

**Handling flags:** none.

**Assumptions:** Reasoned order of magnitude for one soul change; larger law changes scale up. The user fainted after the talent rewrite.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Warp Reality (10-T-L-WRR) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 10 | 10 | `0000000010101` |
| k2 School | Transmutation | 7 | `0000000001111` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | Sight (limited by divine rank) | 22 | `0000000101101` |
| k6 Duration | permanent | 29 | `0000000111011` |

### Incantation

Spoken as **Zyiebelbi** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 4→3 | 3 |
| k2 School | 0→11 1→12 2→0 3→1 | 4 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 3→11 5→0 | 4 |
| k6 Duration | 0→7 1→8 3→10 4→11 5→12 | 5 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#ae00e6`.

![[Warp Reality (10-T-L-WRR) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 10 | 1.000 | 1.000 | `#ff00bf` (400 nm eq.) | source grid |
| School | Transmutation | 0.875 | 0.992 | `#9600ff` (438 nm eq.) | source grid |
| Duration | permanent | 0.974 | 1.000 | `#ff00df` (408 nm eq.) | RI half-step |
| Range | Sight (limited by divine rank) | 0.794 | 0.979 | `#2400ff` (462 nm eq.) | RI half-step |

Relative luminosity scales with initial energy: log10(E) = 6.02. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `10·T·None`; the k4 to k6 lines (None, Sight (limited by divine rank), permanent) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `10·T·None` |
| Standard spectrometer detection range | 101.92 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 141,804 Pz (0.05 × Q10) |
| Counter drawn cold (all six layers) | 283,608 Pz (0.10 × Q10) |
| Unravel after completion | 283,608 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Life, 2x Flexibility, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1c 2d 1F 2h` (Light, 2x Life, Potential, 2x Flexibility).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 173,132 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Draw sits inside the 10th Tier quantum of 2.84 MPz Pz (36.6% of it). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 10th Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Transmutation school with aspect lean Life, 2x Flexibility, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 10 Workings]] |
| School | [[Transmutation]] |
| Affinity | [[Transmutation]] (T) |
| Function | [[Divination and Sensing]], [[Necromantic and Soul Workings]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Low]] |

Similar workings: [[Wish (9-C-L-WSH)|Wish]] (base) · [[Absolute Break (10-T-L-ABS)|Absolute Break]] (10) · [[Death's Decree (10-N-L-DSD)|Death's Decree]] (10) · [[Epic Massacre (10-N-L-EM)|Epic Massacre]] (10) · [[Greater Disjunction (10-A-L-GD)|Greater Disjunction]] (10) · [[Alternative World Reincarnation (8-N-L-AWR)|Alternative World Reincarnation]] (8) · [[Karsus' Avatar (10-T-M-KA)|Karsus' Avatar]] (10) · [[War God's Possession (10-T-M-WGSP)|War God's Possession]] (10) · [[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT)|Nine-Headed Nightmare Hydra Transformation]] (9).


---

## Tactical Assessment

Strategic: creates gifted soldiers or removes an enemy's talents; bounded by the user's divine rank.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 10 Workings]] · [[Transmutation]] · [[Spell Breakdown Procedure]] · [[Parzival]]
