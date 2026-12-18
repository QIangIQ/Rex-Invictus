---
tags:
  - rex-invictus/magic-system
  - rex-invictus/parzival
  - source/wmw
aliases:
  - Degree-Parzival Conversion
  - WMW Degree
  - Magus Rank Conversion
updated: 2026-11-28
---

**[[Magus Rank and Degree Conversion]]** translates the measurement system of the Magus World into [[Parzival Thaumaturgy]]: the spell-power *degree*, the Magus ranks, spiritual force and the later soul, law and divine-force readings. (Lore adapted from *Warlock of the Magus World*; see [[Warlock of the Magus World Series]].) It lets a Magus spell, potion or breakthrough be costed in [[Parzival|Parzivals]] and filed in the [[Spell Registry]] beside the corpus workings.

---

## Hierarchical Placement

- [[Parzival Thaumaturgy]]
  - Foundations
    - [[Mana-Parzival Conversion]]
    - [[Parzival Energy Budget]]
    - [[Caster Capacity and Tiers]]
    - **Magus Rank and Degree Conversion** (this note)

---

## The degree

In the source, one **degree** of spell power is the energy released by one gram of magic crystal, and attack and defence share the scale: a forcefield holds against any attack of lower degree. The source gives fixed bands (Ch 448): under 20 degrees is acolyte level, 20 to 80 rank 1, 80 to 200 rank 2, over 200 rank 3, and over 300 threatens a Crystal Phase Magus.

**Conversion: 1 degree = 1 Pz of delivered effect energy (E_effect).** One gram of magic crystal therefore releases about 1.5 kJ into a working.

Calibration against the registry:

| Magus working | Degrees | PT reference | PT effect draw |
|---|---|---|---|
| Acidic Aqua Shot (acolyte) | 5 | [[Acid Arrow (2-V-L-AA)\|Acid Arrow]] | about 7 Pz effect, 11.4 Pz total |
| Latent Fireball (rank 1) | 51 | Tier 2 to 3 median total | 28 to 183 Pz |
| Rank 3 band | 200 to 400 | Tier 3 to 4 median total | 183 to 269 Pz |
| Fatality's Tip (rank 3) | 330 to 360 | Tier 4 | about 270 Pz |

Defensive degrees convert the same way: a ward rated at D degrees absorbs D Pz of incoming effect, which matches the ward absorption rate in the [[Parzival Energy Budget]] (capacity up to the quantum paid in).

## Magus ranks as tiers

The Magus ranks sit one step above the corpus tiers, because a rank 1 Magus already casts at the second-tier band.

| Magus stage | PT tier | Spiritual force band | Reservoir at 100 Pz per point | PT reservoir for the tier |
|---|---|---|---|---|
| Acolyte levels 1 to 3 | 0 to 1 | under 20 | under 2,000 Pz | 700 Pz (Tier 1) |
| Rank 1 | 2 | 20 to 80 | 2,000 to 8,000 Pz | 3,303 Pz |
| Rank 2 | 3 | 80 to 200 | 8,000 to 20,000 Pz | 9,427 Pz |
| Rank 3 (Vapour, Liquid, Crystal) | 4 | 200 to 400 | 20,000 to 40,000 Pz | 19,043 Pz |
| Rank 4 Morning Star | 5 | 500 and up | 50,000 Pz and up | 52,212 Pz |
| Rank 5 Radiant Moon | 6 | soul force 100 to 300 | see soul force | 123,266 Pz |
| Rank 6 Breaking Dawn | 7 | Heavenly Astral units | see soul force | 264,466 Pz |
| Rank 7 (one law grasped) | 8 | law comprehension 100% | n/a | 648,288 Pz |
| Rank 8 (laws fused into a path) | 9 | several laws | n/a | 1.69 MPz |
| Rank 9 (path holding space and time) | 10 and up | n/a | n/a | above [[Universal Legum of Metaphysic-Thaumological Utilization\|ULMTU-XVI]] |

**Spiritual force: 1 point = 100 Pz of reservoir.** Magic power tracks spiritual force one to one in the source, so a Magus's magic power is their reservoir. A spell's stated spiritual-force cost is its slot draw: Acidic Aqua Shot costs 2 spiritual force, about 200 Pz, against a Tier 1 quantum of 350 Pz.

World of Gods workings (the Weave, Ch 779 on) are corpus spells already. Their spell level is their PT tier, and they use the SRD notes in the registry directly.

## Soul force, laws and divine force

These readings appear once spiritual force stops being the limit (rank 4 and up). PT has no field quantity for them yet, so they are recorded as multipliers on top of the tier.

| Source reading | First chapter | PT treatment |
|---|---|---|
| Soul force (star grades, Five Star = 96) | Ch 593 | Sets the caster's tier from rank 4 to 6; 300 soul force (Full Moon) = Tier 6 cap |
| Law comprehension (% per law) | Ch 663 on | Read as [[Divine Affinity]] for that law's school: 50% gives factor 1, 100% gives factor 2 |
| Origin Force Saturation (%) | Ch 975 on | Fraction of the Tier 9 quantum the caster can pull from outside their own reservoir |
| Divine force (calibrated, 200 at first reading) | Ch 1005 to 1113 | Counts as [[Divine Energy]]; 1 point = 1 Mn (350 Pz) toward topping the reservoir |

## Unit rebasing

The source changes its stat units when power outgrows them (Heavenly Astral units at rank 6; the World of Gods scale at rank 8, where spiritual force 653.19 reads as 99). In PT the tier quantum Q_T = 350·e^(T−1) already rescales by a factor e per tier, so no extra rebasing is needed: a jump of one Magus rank is one tier.

## Scale check

The two scales match in shape, not just at one calibration point.

| Check | Magus World | Parzival Thaumaturgy |
|---|---|---|
| Growth per step | Band edges 20, 80, 200 and 500 (degrees to rank 3 from Ch 448, then spiritual force at rank 4) rise about 2.9 times per rank | Reservoirs from Tier 1 to Tier 5 rise about 2.9 times per tier; the quantum rises by e (2.72) |
| Spiritual force bands | 20, 80, 200, 500 per rank, the same steps as the degree bands | Reservoir 700, 3,303, 9,427, 19,043, 52,212 Pz |
| Pool to delivered effect | Acidic Aqua Shot: 2 spiritual force (200 Pz) delivers 5 degrees, about 2.5% | Acid Arrow: about 7 Pz of effect from a 350 Pz quantum, about 2% |
| Rank 3 single target | Fatality's Tip, 330 to 360 degrees | Tier 4 median working, about 270 Pz |

Both systems grow by about a factor of e per step, so one Magus rank maps to one tier without a correction term.

## Consistency rules

A 2026-11-28 audit compared every Magus World working with its corpus base. The constants held, but 43 of the 144 modelled workings sat outside the corpus envelope, mostly because the first pass priced area spells at three full exposures over large spheres. These rules now apply to every Magus World working:

1. **Stated cost.** Where the source gives a spiritual-force cost, the total draw is at most 100 Pz per point paid.
2. **Reservoir.** One cast takes at most half the PT reservoir of its tier. The exceptions are a named outside supply (potions, an artifact, a formation, a bloodline imprint, a god or divine force) and an all-out final technique, which may take up to 90%.
3. **Band.** A working filed against a corpus base keeps ln(E / E_base) − (T − T_base) between −1.5 and +1.5, so it stays within a factor of e^1.5 of the base scaled by e per tier. An outlier is moved one factor of e inside the band.
4. **Measured figures win.** Where the chip measured degrees, or the cost is the physical work of a feat the text shows, the figure stands and the base link is read as loose.
5. **Temperature is not power.** "A thousand degrees" of heat is a temperature and never converts at 1 Pz per degree.

Corpus figures are never changed (see [[Warlock of the Magus World Series]]). Some corpus bases are outliers themselves: Fireball (13,101 Pz) costs more than a full Tier 3 reservoir. That is why Latent Fireball, measured at 51 degrees, stays far below it.

### Changes made on 2026-11-28

| Working | Before (Pz) | After (Pz) | Grade | Reason |
|---|---|---|---|---|
| [[Aurora Beam (4-V-L-ABR)\|Aurora Beam]] | 5,816 | 1,887 | L | Cost 44% of Prismatic Spray, three tiers higher. Brought to the tier-scaled Prismatic Spray figure. |
| [[Blood Flame (5-V-L-BF)\|Blood Flame]] | 12,700 | 12,700 | L | Kept: the cost is the physical heat needed to sublime the ice it is shown melting. Fire Shield only shields its bearer, so the bases differ in function. |
| [[Clayde's Heat Forcefield (2-V-L-CSHF)\|Clayde's Heat Forcefield]] | 215 | 215 | L | Kept at the measured 24 degree flame and the capacity derived from 4.6% damage per strike. Fire Shield carries no ward capacity, so the two differ in function. |
| [[Cloud of Afterlife (1-C-M-CAO)\|Cloud of Afterlife]] | 3,509 | 485 | H to M | The source states a cost of 5 spiritual force (500 Pz), but the model charged 3,500 Pz by pricing three full acid exposures over a 20 ft sphere. Scaled to the stated cost, which matches a slow villa clearance rather than a killing cloud. |
| [[Death's Blade (4-P-M-DSB)\|Death's Blade]] | 28,038 | 9,605 | M | The model charged 28,000 Pz. The source pays with several potions, but gives no amount, so it is capped at half the Tier 4 reservoir. |
| [[Desas' Flying Palm (5-V-L-DFP)\|Desas' Flying Palm]] | 15,191 | 2,217 | L | Chosen 50 t effective palm mass made it 7 times Flying Palm at the same tier. Set equal to Flying Palm, as Desas' casting of the same spell. |
| [[Dimensional Banishment (10-A-L-DBM)\|Dimensional Banishment]] | 50,541 | 2,242,541 | L | Priced at a fifth of Banishment despite being six tiers higher. Raised toward the tier-scaled Banishment figure and capped at half the Tier 10 reservoir; the trap formation supplies it. |
| [[Dream Eater (4-I-H-DE)\|Dream Eater]] | 10,182 | 9,676 | H | Dream only carries messages, so the gap to its base is a gap in function. Trimmed to half the Tier 4 reservoir; the ten-day bloodline cooldown is its limit. |
| [[Eternal Light (2-V-L-EL)\|Eternal Light]] | 210 | 210 | L | Kept at the measured 100 to 300 degrees. Its 50 year duration is paid from dreamforce, which is why it costs less than Continual Flame. |
| [[Extradimensional Summon (9-C-L-ES)\|Extradimensional Summon]] | 48,348 | 321,262 | L | Cost 6% of Gate at the same tier. Brought to one step below Gate. |
| [[Eye of Petrification (2-T-L-EPE)\|Eye of Petrification]] | 252 | 107 | L | Stated cost is 1 spiritual force (100 Pz); the model priced full petrification of an 80 kg body at 240 Pz. Scaled to the stated cost; the rank 2 apex rating belongs to the later augmented form. |
| [[Fatality's Tip (4-V-L-FST)\|Fatality's Tip]] | 415 | 415 | L | Kept at the measured 330 to 360 degrees from 42,912 simulation runs. It is a single point; Disintegrate is a loose base two tiers up. |
| [[Fire Rain Annihilation (5-V-M-FRA)\|Fire Rain Annihilation]] | 1,000,287 | 47,287 | H to M | The model read 'each wisp over a thousand degrees' as power degrees; it is a temperature. Re-priced as an all-out final technique at 90% of a rank 4 reservoir. |
| [[Flaming Cloud of Afterlife (1-C-M-FCA)\|Flaming Cloud of Afterlife]] | 3,508 | 485 | H to M | Same spell as Cloud of Afterlife with conductive particles added, so it takes the same 5 spiritual force (500 Pz) ceiling. |
| [[Greater Entanglement (4-C-M-GE)\|Greater Entanglement]] | 950 | 5,671 | L to M | Cost about the same as Entangle three tiers lower. Brought to one step below the tier-scaled Entangle figure. |
| [[Iceberg Torrent (4-V-L-ITE)\|Iceberg Torrent]] | 81,018 | 19,070 | M to L | The model charged 81,000 Pz for a two-caster spell. Capped at two half Tier 4 reservoirs. |
| [[Illusory Body (Second Stage) (3-I-L-IBSS)\|Illusory Body (Second Stage)]] | 59.2 | 248 | L | Cost under a third of Invisibility a tier lower. Brought level with Invisibility. |
| [[Kemoyin Serpent Transformation (5-T-M-KST)\|Kemoyin Serpent Transformation]] | 48,294 | 26,287 | M | Drew 92% of a rank 4 Magus's reservoir for one transformation that the source holds through a long fight. Capped at half the Tier 5 reservoir. Shapechange is a loose base four tiers up. |
| [[Latent Fireball (2-V-L-LF)\|Latent Fireball]] | 65.9 | 65.9 | L | Kept at the measured 51 degrees. Corpus Fireball (13,101 Pz) is itself priced above its Tier 3 reservoir; Latent Fireball sits inside the rank 1 band of 20 to 80 degrees, so it is a lesser cousin, not an equal. |
| [[Lightning Spear (4-V-L-LS)\|Lightning Spear]] | 430 | 1,211 | L | Cost 38% of Lightning Bolt a tier lower. Brought level with Lightning Bolt. |
| [[Mass Summon Earth Elementals (10-C-L-MSEE)\|Mass Summon Earth Elementals]] | 170,711 | 1,167,037 | L | Cost 8 times Conjure Elemental for five tiers' difference. Brought to one step below the tier-scaled figure. |
| [[Meteor Explosion (10-V-L-MET)\|Meteor Explosion]] | 245,040 | 905,494 | L | Cost 28% of Meteor Swarm a tier lower. Brought level with Meteor Swarm. |
| [[Nine-Headed Nightmare Hydra Transformation (9-T-L-NHNHT)\|Nine-Headed Nightmare Hydra Transformation]] | 5,533,977 | 324,988 | M to L | A 5 MPz plane-crossing term came from the distance formula, far above Plane Shift (73,765 Pz). Brought to one band step above Shapechange. |
| [[Ring of Fire Resistance (3-A-L-RFRG)\|Ring of Fire Resistance]] | 241 | 119 | L | The chosen 500 W ring upkeep made it 2.6 times Fire Shield, which sits a tier higher. Brought level with Fire Shield. |
| [[Scales of Kemoyin (2-A-L-SK)\|Scales of Kemoyin]] | 196 | 104 | L | Stated cost is 1 spiritual force (100 Pz); the model ward came to 187 Pz. Scaled to the stated cost. |
| [[Secondary Energy Air Cannon (3-V-L-SEAC)\|Secondary Energy Air Cannon]] | 176 | 176 | L | Kept: about 150 Pz sits inside the rank 2 band of 80 to 200 degrees. Gust of Wind is a minute-long wind line, so it is a loose base. |
| [[Sentinel Slates (2-C-M-SST)\|Sentinel Slates]] | 13,424 | 1,614 | H to M | The model's eight-hour wide-area sensing upkeep came to 13,400 Pz, four times a rank 1 Magus's reservoir. Capped at half the Tier 2 reservoir. Alarm is a loose base here, since the slates are three conjured sentries. |
| [[Shadow Concealment (2-I-L-SCD)\|Shadow Concealment]] | 27.7 | 81.6 | L | Cost 15% of Invisibility at the same tier. Brought to one step below Invisibility, since it is only partial transparency. |
| [[Shadow Flames (3-V-L-SFA)\|Shadow Flames]] | 6,336 | 2,422 | M to L | Priced the same as Flame Strike, two tiers higher, because of a 40 ft column at three exposures. Brought to one step below the tier-scaled Flame Strike figure, inside the rank 2 band. |
| [[Shadow Servant (4-C-L-SSW)\|Shadow Servant]] | 468 | 1,821 | L | Cost twice Unseen Servant three tiers lower. Brought to one step below the tier-scaled figure. |
| [[Shapeshifting (1-T-L-SHPP)\|Shapeshifting]] | 35.3 | 13.3 | L | Eight hours of emission masking made it nine times the price of Disguise Self at the same tier. Brought to one band step above Disguise Self. |
| [[Singularity (7-P-L-SNG)\|Singularity]] | 4,193 | 15,546 | L | Cost 6 times Arcane Singularity for four tiers' difference. Brought to one step below the tier-scaled figure. |
| [[Skyfire Rain (10-V-L-SRY)\|Skyfire Rain]] | 2,523,750 | 1,055,890 | L | Over 135 times Fire Storm for three tiers' difference. Brought to one band step above the tier-scaled Fire Storm figure. |
| [[Space-time Shift (10-C-L-STS)\|Space-time Shift]] | 35,502 | 577,896 | L | Priced at 51 Pz against Teleport's 73,412 Pz three tiers lower. Brought to one band step below the tier-scaled Teleport figure; divine force pays for it. |
| [[Storm (4-V-L-STRR)\|Storm]] | 52,082 | 9,588 | M to L | The model charged 52,000 Pz, 2.7 times a rank 3 Magus's reservoir. Capped at half the Tier 4 reservoir. |
| [[Summon Demonic Army (10-C-M-SDAM)\|Summon Demonic Army]] | 251,022 | 901,642 | M | Cost 30% of Gate a tier lower. Brought level with Gate. |
| [[Sun Scorching Nirvana (7-V-L-SSNS)\|Sun Scorching Nirvana]] | 464,430 | 132,056 | M to L | Cost 3.6 times Sunburst, a tier higher. Brought level with Sunburst; the bloodline imprint pays for it, not the reservoir. |
| [[Toxic Bile (3-C-L-TBX)\|Toxic Bile]] | 18,943 | 1,002 | M to L | Stated cost is 10 spiritual force (1,000 Pz), but the model charged 18,900 Pz for a 60 ft sphere at three exposures, twice a rank 2 Magus's whole reservoir. Scaled to the stated cost. |
| [[Void Devourer (5-P-L-VDI)\|Void Devourer]] | 39,689 | 26,191 | L | Charged 39,700 Pz, 76% of a rank 4 reservoir. Capped at half the Tier 5 reservoir. Supermassive Black Hole is only a thematic link. |
| [[War God's Possession (10-T-M-WGSP)\|War God's Possession]] | 9,651,763 | 9,651,763 | M | Kept: the body-growth cost is paid by the descending god; the caster pays only the hammer upkeep. |
| [[Warp Reality (10-T-L-WRR)\|Warp Reality]] | 98,361 | 1,038,794 | L | Cost a tenth of Wish a tier lower. Brought level with Wish; divine force pays for it. |
| [[Wilting Domain (4-N-L-WDL)\|Wilting Domain]] | 50,533 | 9,588 | M to L | The model charged 50,400 Pz, 2.6 times a rank 3 Magus's reservoir. Capped at half the Tier 4 reservoir. |
| [[World Devour (9-C-L-WDR)\|World Devour]] | 1,053,769 | 855,433 | L | Set at a full Tier 9 quantum by order of magnitude, above half the Tier 9 reservoir. Capped there. Supermassive Black Hole is only a thematic link. |

## Status

The two constants (1 degree = 1 Pz, 1 spiritual force = 100 Pz) are calibration choices made on 2026-11-28 to fit the existing registry. They are open to the author's ruling, and the [[Spell Registry]] WMW entries are computed from them. The consistency rules above were added on 2026-11-28 after the audit and are also open to ruling.

---

## Related

[[Parzival Thaumaturgy]] · [[Warlock of the Magus World Series]] · [[Mana-Parzival Conversion]] · [[Caster Capacity and Tiers]] · [[Parzival Energy Budget]] · [[Elemental Essence Conversion]] · [[Deductive Spell Simulation]]
