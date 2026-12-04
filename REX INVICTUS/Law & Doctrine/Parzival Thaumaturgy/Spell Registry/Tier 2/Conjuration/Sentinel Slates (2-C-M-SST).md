---
tags:
  - rex-invictus/magic-system
  - rex-invictus/spell-registry
  - spell/tier-2
  - spell/conjuration
  - source/wmw
aliases:
  - "2nd Tier Spell: Sentinel Slates"
  - "Sentinel Slates"
  - "2-C-M-SST"
  - "Sentinel Slates (modified)"
registry_id: 2-C-M-SST
attribute_code: "2·Con·None·None·60 feet·8 hours"
incantation: "Hewyniy"
tier: 2
school: Conjuration
affinity: C
grade: M
pz_total: 1614.3
pz_quantum: 951.4
t_e: 2.53
updated: 2026-11-28
---

**Sentinel Slates** (`2-C-M-SST`) is a 2nd Tier working of the [[Conjuration]] school in [[Parzival Thaumaturgy]]. Magus World working (lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]]). Its modelled draw is **1,614 Pz** against a slot quantum of 951 Pz, which puts its energy-equivalent tier at T_E 2.53 and its handling grade at **Medium**.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - [[Spell Registry]]
    - [[Tier 2 Workings]]
      - [[Conjuration]]
        - **Sentinel Slates** (this note)

---

## Identification

| Field | Value |
|---|---|
| Registry tag | `2-C-M-SST` (see [[Spell Registry Identifier Standard]]) |
| Attribute code | `2·Con·None·None·60 feet·8 hours` |
| Incantation | *Hewyniy* |
| Affinity | C (Conjuration) |
| Source | Warlock of the Magus World |

## Working Profile

| Attribute | Value |
|---|---|
| Tier | 2nd Tier |
| School | [[Conjuration]] |
| Casting time | 10 minutes |
| Range | 60 feet |
| Area | single point or target |
| Duration | 8 hours |
| Components | spoken (incantation), somatic (glyph kata), material focus. Material: vials of grey slate powder, consumed |
| Ritual | no |
| Practitioner lineages | Wizard |

### Effect

Slate sentries rise from the ground and watch the surrounding land, alerting the caster to intruders. The modified form covers about a dozen miles and can carry runes that draw large creatures in.

### Mechanism

The field animates powdered slate into simple constructs that feel ground vibration and energy waves and relay them to the caster.

### Magus World record

| Field | Value |
|---|---|
| Source rank | rank 1 summon (see [[Magus Rank and Degree Conversion]]) |
| Chapters | 139, 140 |
| Source figures | range: a dozen miles after modification; other: energy-concentration runes added to lure a giant |
| How it was derived or tested | A Magus modified the standard summon to extend its range; modification takes many experiments. |
| Base working | [[Alarm (1-A-L-ALR)]] |
| Consistency pass (2026-11-28) | The model's eight-hour wide-area sensing upkeep came to 13,400 Pz, four times a rank 1 Magus's reservoir. Capped at half the Tier 2 reservoir. Alarm is a loose base here, since the slates are three conjured sentries. See [[Magus Rank and Degree Conversion#Consistency rules]]. |

---

## Energy Model

Computed under [[Parzival Energy Budget]] at ideal efficiency (η = 1). Constants come from [[Mana-Parzival Conversion]].

| Term | Formula | Pz |
|---|---|---|
| Forming three slate sentries | `3 x 15 kg x 10 Pz/kg, x 0.119 (consistency pass)` | 53.7 |
| [upkeep] sentry autonomy | `0.15 Pz/s x 28800 s (3 sentries, 8 hours), x 0.119 (consistency pass)` | 515 |
| [upkeep] wide-area sensing | `0.3 Pz/s x 28800 s (0.001 x (1000 m / 10) per sentry), x 0.119 (consistency pass)` | 1,031 |
| Pattern cost | `0.01 × Q2 × (1 + 0.50)` | 14.3 |

| Quantity | Value |
|---|---|
| Effect energy | 53.7 Pz |
| Upkeep energy | 1,546 Pz (0.0537 Pz/s) |
| **Total draw** | **1,614 Pz** (2,421.4 kJ) |
| Slot quantum Q2 | 951 Pz |
| Field gain (draw / quantum) | 1.7 |
| Energy-equivalent tier T_E | 2.53 |
| Handling points | 0.50 |
| Grade score | 0.76 → M |

**Handling flags:** consumed material, long cast.

**Assumptions:** Sentry count, mass, cast time and 8 hour watch chosen; the dozen-mile reach is treated as three overlapping 1 km sensing zones plus relay.

---

## Notation

### Glyph

Written as a 13-point glyph under [[Spell Writing (Glyph Notation)]], one layer per attribute with skip k equal to the attribute's place. Feature numbers come from the [[Glyph Key Tables]].

![[Sentinel Slates (2-C-M-SST) glyph.svg]]

| Layer | Feature | Key | Binary |
|---|---|---|---|
| k1 Tier | 2 | 2 | `0000000000101` |
| k2 School | Conjuration | 1 | `0000000000011` |
| k3 Damage | None | 7 | `0000000001111` |
| k4 Area | None | 0 | `0000000000001` |
| k5 Range | 60 feet | 10 | `0000000010101` |
| k6 Duration | 8 hours | 8 | `0000000010001` |

### Incantation

Spoken as **Hewyniy** under [[Spell Speech (Incantation)]] (sounds in [[Incantation Sound Tables]]).

Upcast forms: T3: *Lihewyniy* · T4: *Vihewyniy* · T5: *Tihewyniy* · T6: *Rihewyniy* · T7: *Mihewyniy* · T8: *Nihewyniy* · T9: *Xyihewyniy*.

### Somatic kata

Each stroke traces one chord from vertex a to vertex b (vertex 0 is top-right, numbered counter-clockwise; each chord runs k steps clockwise), layer by layer from k1 outward, under [[Somatic Notation (Gesture)]].

| Layer | Strokes | Count |
|---|---|---|
| k1 Tier | 0→12 2→1 | 2 |
| k2 School | 0→11 1→12 | 2 |
| k3 Damage | 0→10 1→11 2→12 3→0 | 4 |
| k4 Area | 0→9 | 1 |
| k5 Range | 0→8 2→10 4→12 | 3 |
| k6 Duration | 0→7 4→11 | 2 |

### Spectral signature

Line positions follow the rule recovered from the published plates in [[Arcane Spectroscopy]] (see [[Spectral Key Tables]]). Blended swatch colour: `#82d856`.

![[Sentinel Slates (2-C-M-SST) spectrum.svg]]

| Line | Feature | x | Brightness | Colour | Basis |
|---|---|---|---|---|---|
| Tier | 2 | 0.200 | 1.000 | `#ffea00` (640 nm eq.) | source grid |
| School | Conjuration | 0.125 | 0.997 | `#ff8300` (662 nm eq.) | source grid |
| Duration | 8 hours | 0.474 | 0.963 | `#00ff66` (558 nm eq.) | source grid |
| Range | 60 feet | 0.588 | 0.927 | `#00fbff` (524 nm eq.) | source grid |

Relative luminosity scales with initial energy: log10(E) = 3.21. Stationary castings show only the rest lines; a travelling working shifts them by v/c and brightens with speed.

### MINT and MCM profile

Under [[Magical Countermeasures and Magical Intelligence (MCM-MINT)]] a field [[Arcane Spectrometer]] classifies this working from its k1 to k3 lines. Its threat trigram is `2·C·None`; the k4 to k6 lines (None, 60 feet, 8 hours) refine it to a registry match.

| Quantity | Value |
|---|---|
| Threat trigram (k1·k2·k3) | `2·C·None` |
| Standard spectrometer detection range | 4.02 km (r = 1 km × √(E/100 Pz)) |
| Counter with pre-loaded trigram | 47.6 Pz (0.05 × Q2) |
| Counter drawn cold (all six layers) | 95.1 Pz (0.10 × Q2) |
| Unravel after completion | 404 Pz (cold counter + 20% of remaining upkeep) |

### Aspect vector

Under [[Aspect Theory of Magic]] the damage aspect is Light, Life, Potential, Stagnancy and the school lean is Beyond, Prodigious, Potential, Movement. The working vector used by [[Recast Tension and Combination Affinity]] is `1a 1c 1d 1e 2F` (Beyond, Light, Life, Prodigious, 2x Potential).

---

## ULMTU Compliance

Assessed against the [[Universal Legum of Metaphysic-Thaumological Utilization]].

| Lex | Name | Application |
|---|---|---|
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-I]] | Lex Fontis | Mean draw over one 6 s cast is 269 Pz/s, far above the 1 μPz/s divine floor, so the working is classed as divine. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-III]] | Lex Limitationis | Physical output is 1.70 times the tier quantum. The excess is field gain from pattern alignment and is legal only while the caster holds the full 2nd Tier pattern; a degraded pattern falls back to the quantum. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VII]] | Lex Methodi | Has a fixed, repeatable procedure (ritual or extended casting). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-VIII]] | Lex Nexus | Operates through a connection (spatial fold, plane link or sympathetic thread). |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-X]] | Lex Aequilibrii | Matter or motion it creates is paid for by field return; it redistributes energy and creates nothing for free. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVIII]] | Lex Curvae Magisterii | Mastery runs from access at 2nd Tier up through upcasting; see [[Caster Capacity and Tiers]]. |
| [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XIX]] | Lex Specialisationis Thematicae | Specialised under the Conjuration school with aspect lean Beyond, Prodigious, Potential, Movement. |

---

## Classification

| Classifier | Browse |
|---|---|
| Tier | [[Tier 2 Workings]] |
| School | [[Conjuration]] |
| Affinity | [[Conjuration]] (C) |
| Function | [[Summoning and Conjured Creatures]] |
| Grade | [[Spell Registry Identifier Standard#Grade\|Medium]] |

Similar workings: [[Alarm (1-A-L-ALR)|Alarm]] (base) · [[Hocada Beast (4-C-L-HB)|Hocada Beast]] (4) · [[Shadow Clone (2-I-M-SCA)|Shadow Clone]] (2) · [[Shadow Servant (4-C-L-SSW)|Shadow Servant]] (4) · [[Animate Rope (1-T-L-ARI)|Animate Rope]] (1) · [[Battle Chain (2-C-L-BCT)|Battle Chain]] (2) · [[Misted Leap (2-C-L-ML)|Misted Leap]] (2) · [[Cloud of Afterlife (1-C-M-CAO)|Cloud of Afterlife]] (1).


---

## Tactical Assessment

A persistent picket line for a camp or base; the lure runes turn it into bait for a large threat.

---

## Related

[[Parzival Thaumaturgy]] · [[Spell Registry]] · [[Tier 2 Workings]] · [[Conjuration]] · [[Spell Breakdown Procedure]] · [[Parzival]]
