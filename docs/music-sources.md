# Where the music comes from

All the music in the game is an original composition by [Abdullah-z3tr](https://github.com/Abdullah-z3tr). The notes are written in [`tools/score/world.py`](../tools/score/world.py) and played by [`tools/score/band.py`](../tools/score/band.py). Every sound in it is a recording of a real instrument, a real men's choir or recorded metal shouts. No synthesiser was used. The guitar amplifier and the hall echo are calculated.

كل موسيقى اللعبة ألحان أصلية، وكل أصواتها تسجيلات آلات حقيقية وكورال رجالي حقيقي، ومرخّصة للنشر.

| Piece | Walking | Fighting | Key and speed |
|---|---|---|---|
| Main menu and the site | `menu.mp3` |  | D hijaz, 72 bpm |
| أرض الملح, the salt pans | `salt-w.mp3` | `salt-f.mp3` | D hijaz, 147 bpm |
| البلدة الفاضية, the empty town | `town-w.mp3` | `town-f.mp3` | E phrygian, 125 bpm |
| النخيل الغرقان, the drowned palms | `palms-w.mp3` | `palms-f.mp3` | C minor in 12/8, 112 bpm |
| جبل الأجراس, the mountain of bells | `bells-w.mp3` | `bells-f.mp3` | B phrygian, 119 bpm |
| أفران الملح, the salt kilns | `kilns-w.mp3` | `kilns-f.mp3` | F sharp phrygian dominant, 169 bpm |
| قاع البئر, the bottom of the well | `deep-w.mp3` | `deep-f.mp3` | C sharp phrygian, 135 bpm |
| صخر, the brother |  | `boss1-f.mp3` | D phrygian, 157 bpm |
| صخر awake, on the theme of ضاري |  | `boss2-f.mp3` | E hijaz, 181 bpm |
| The ending | `end.mp3` |  | D hijaz, 72 bpm |
| One blow of drum, gong and voices between two pieces | `blow.mp3` |  |  |

The walk and the fight of a place have the same length, the same chords and the same tune.

## The libraries

| Library | Recorded by | Licence | What it means here |
|---|---|---|---|
| [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE): cellos, basses, violas, horns, trombones, bells, gongs, giant drums | Versilian Studios: Sam Gossner, Simon Dalzell and others | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Free for any use, no credit needed |
| [Black And Green Guitars](https://github.com/sfzinstruments/karoryfer.black-and-green-guitars), [Growlybass](https://github.com/sfzinstruments/karoryfer.growlybass), [Horse Pulse](https://github.com/sfzinstruments/Karoryfer.HorsePulse) (a bass tagelharpa, plucked), [Big Rusty Drums](https://github.com/sfzinstruments/karoryfer.big-rusty-drums), [272 Merry Orks](https://github.com/sfzinstruments/karoryfer.272-merry-orks) (the shouts: metal vocals, tuned down) | Karoryfer Samples | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Free for any use, no credit needed |
| [Cithara Barbarica](https://github.com/sfzinstruments/cithara-barbarica), a ten-string medieval lyre | sfzinstruments | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Free for any use, no credit needed |
| [Sonatina Symphonic Orchestra](https://github.com/peastman/sso): the men's choir, cymbals, timpani, chimes | Mattias Westlund | [CC Sampling Plus 1.0](https://creativecommons.org/licenses/sampling+/1.0/) | Free to use inside new works, with credit. Not allowed in advertisements |

## Every recording (457)

Changes made to them: cut, tuned, levelled, and mixed with a hall echo. The guitars went through a calculated amplifier.

### sgossner/VSCO-2-CE

- `Brass/F Horn/sus/`: `MOHorn_sus_A#1_v3_1.wav`, `MOHorn_sus_A2_v3_1.wav`, `MOHorn_sus_C3_v3_1.wav`, `MOHorn_sus_D2_v3_1.wav`, `MOHorn_sus_F2_v3_1.wav`
- `Brass/Tenor Trombone/stac/`: `tenortbn_stac_A#1_v3_rr1.wav`, `tenortbn_stac_A#1_v3_rr2.wav`, `tenortbn_stac_A#2_v3_rr1.wav`, `tenortbn_stac_A#2_v3_rr2.wav`, `tenortbn_stac_D3_v3_rr1.wav`, `tenortbn_stac_D3_v3_rr2.wav`, `tenortbn_stac_F1_v3_rr1.wav`, `tenortbn_stac_F1_v3_rr2.wav`, `tenortbn_stac_F2_v3_rr1.wav`, `tenortbn_stac_F2_v3_rr2.wav`, `tenortbn_stac_F3_v3_rr1.wav`, `tenortbn_stac_F3_v3_rr2.wav`
- `Brass/Tenor Trombone/sus/`: `tenortbn_sus_C#3_v3_1.wav`, `tenortbn_sus_C3_v3_1.wav`, `tenortbn_sus_D2_v3_1.wav`, `tenortbn_sus_F2_v3_1.wav`
- `Percussion/`: `Anvil_Hit1_v3_Sum.wav`
- `Strings/Cello Section/spic/`: `spic_A2_v2_RR1.wav`, `spic_A2_v2_RR2.wav`, `spic_B1_v2_RR1.wav`, `spic_B1_v2_RR2.wav`, `spic_C1_v2_RR1.wav`, `spic_C1_v2_RR2.wav`, `spic_C3_v2_RR1.wav`, `spic_C3_v2_RR2.wav`, `spic_D2_v2_RR1.wav`, `spic_D2_v2_RR2.wav`, `spic_E1_v2_RR1.wav`, `spic_E1_v2_RR2.wav`, `spic_F2_v2_RR1.wav`, `spic_F2_v2_RR2.wav`, `spic_G1_v2_RR1.wav`, `spic_G1_v2_RR2.wav`
- `Strings/Cello Section/susvib/`: `susvib_A2_v3_1.wav`, `susvib_B1_v3_1.wav`, `susvib_C1_v3_1.wav`, `susvib_C3_v3_1.wav`, `susvib_D2_v3_1.wav`, `susvib_E1_v3_1.wav`, `susvib_E3_v3_1.wav`, `susvib_F2_v3_1.wav`, `susvib_G1_v3_1.wav`, `susvib_G3_v3_1.wav`
- `Strings/Cello Section/trem/`: `trem_A2_v2_1.wav`, `trem_C3_v2_1.wav`, `trem_D2_v2_1.wav`, `trem_E3_v2_1.wav`, `trem_F2_v2_1.wav`
- `Strings/Solo Contrabass/SusVib/`: `BKCtbss_SusVib_A#0_v3_rr1.wav`, `BKCtbss_SusVib_C1_v3_rr1.wav`, `BKCtbss_SusVib_D1_v3_rr1.wav`, `BKCtbss_SusVib_F#0_v3_rr1.wav`, `BKCtbss_SusVib_G0_v3_rr1.wav`
- `Strings/Viola Section/spic/`: `Violas_spic_A3_v2_rr1.wav`, `Violas_spic_A3_v2_rr2.wav`, `Violas_spic_B2_v2_rr1.wav`, `Violas_spic_B2_v2_rr2.wav`, `Violas_spic_C4_v2_rr1.wav`, `Violas_spic_C4_v2_rr2.wav`, `Violas_spic_D3_v2_rr1.wav`, `Violas_spic_D3_v2_rr2.wav`, `Violas_spic_E2_v2_rr1.wav`, `Violas_spic_E2_v2_rr2.wav`, `Violas_spic_E4_v2_rr1.wav`, `Violas_spic_E4_v2_rr2.wav`, `Violas_spic_F3_v2_rr1.wav`, `Violas_spic_F3_v2_rr2.wav`, `Violas_spic_G2_v2_rr1.wav`, `Violas_spic_G2_v2_rr2.wav`
- `VSCO 1 Percussion/drums/bass/`: `bdrum_f_1.wav`, `bdrum_f_2.wav`, `bdrum_fff_2.wav`
- `VSCO 1 Percussion/drums/other/ethnic/giant/hand/`: `EthnicLargeHand_hit_mp_2.wav`, `EthnicLargeHand_hit_mp_4.wav`
- `VSCO 1 Percussion/drums/other/ethnic/giant/mallet/`: `EthnicLargeMallet_hit_ff_1.wav`, `EthnicLargeMallet_hit_ff_2.wav`
- `VSCO 1 Percussion/varMetal/Gong/`: `gong_hit_ff.wav`, `gong_hit_mf.wav`

### sfzinstruments/karoryfer.272-merry-orks

- `samples/misc/`: `argh_rr1.wav`, `argh_rr2.wav`, `argh_rr3.wav`, `hey_rr1.wav`, `hey_rr2.wav`, `hey_rr3.wav`, `oh_rr1.wav`, `oh_rr2.wav`, `oh_rr3.wav`, `oi_rr1.wav`, `oi_rr2.wav`, `oi_rr3.wav`

### sfzinstruments/Karoryfer.HorsePulse

- `Samples/f/`: `a3_f_rr1.wav`, `a3_f_rr2.wav`, `a3_f_rr3.wav`, `ab3_f_rr1.wav`, `ab3_f_rr2.wav`, `ab3_f_rr3.wav`, `ab4_f_rr1.wav`, `ab4_f_rr2.wav`, `ab4_f_rr3.wav`, `b3_f_rr1.wav`, `b3_f_rr2.wav`, `b3_f_rr3.wav`, `bb3_f_rr1.wav`, `bb3_f_rr2.wav`, `bb3_f_rr3.wav`, `c4_f_rr2.wav`, `c4_f_rr3.wav`, `d3_f_rr1.wav`, `d3_f_rr2.wav`, `d3_f_rr3.wav`, `d4_f_rr1.wav`, `d4_f_rr2.wav`, `d4_f_rr3.wav`, `db4_f_rr1.wav`, `db4_f_rr3.wav`, `e3_f_rr1.wav`, `e3_f_rr2.wav`, `e3_f_rr3.wav`, `eb3_f_rr2.wav`, `eb4_f_rr1.wav`, `eb4_f_rr2.wav`, `eb4_f_rr3.wav`, `f3_f_rr1.wav`, `f3_f_rr2.wav`, `f3_f_rr3.wav`, `f4_f_rr1.wav`, `f4_f_rr2.wav`, `f4_f_rr3.wav`, `g3_f_rr1.wav`, `g3_f_rr2.wav`, `g3_f_rr3.wav`, `g4_f_rr1.wav`, `g4_f_rr2.wav`, `g4_f_rr3.wav`, `gb3_f_rr1.wav`, `gb3_f_rr2.wav`, `gb3_f_rr3.wav`

### sfzinstruments/karoryfer.big-rusty-drums

- `Samples/china_18/cn/oh/`: `cn_vl5_rr1.flac`, `cn_vl5_rr2.flac`, `cn_vl5_rr3.flac`
- `Samples/crash_17/cr/oh/`: `cr_vl5_rr1.flac`, `cr_vl5_rr2.flac`, `cr_vl5_rr3.flac`
- `Samples/hihat_14/lc/oh/`: `ht_lc_vl5_rr1.flac`, `ht_lc_vl5_rr2.flac`, `ht_lc_vl5_rr3.flac`, `ht_lc_vl5_rr4.flac`
- `Samples/hihat_14/qo/oh/`: `ht_qo_vl4_rr1.flac`, `ht_qo_vl4_rr2.flac`, `ht_qo_vl4_rr3.flac`, `ht_qo_vl4_rr4.flac`
- `Samples/kick_24/kick/kick/`: `k_vl12_rr1.flac`, `k_vl12_rr2.flac`, `k_vl12_rr3.flac`, `k_vl12_rr4.flac`, `k_vl13_rr1.flac`, `k_vl13_rr2.flac`, `k_vl13_rr3.flac`, `k_vl13_rr4.flac`, `k_vl14_rr1.flac`, `k_vl14_rr2.flac`, `k_vl14_rr3.flac`, `k_vl14_rr4.flac`
- `Samples/kick_24/kick/oh/`: `k_vl12_rr1.flac`, `k_vl12_rr2.flac`, `k_vl12_rr3.flac`, `k_vl12_rr4.flac`, `k_vl13_rr1.flac`, `k_vl13_rr2.flac`, `k_vl13_rr3.flac`, `k_vl13_rr4.flac`, `k_vl14_rr1.flac`, `k_vl14_rr2.flac`, `k_vl14_rr3.flac`, `k_vl14_rr4.flac`
- `Samples/ride_22/bl/oh/`: `rd_bl_vl4_rr1.flac`, `rd_bl_vl4_rr2.flac`, `rd_bl_vl4_rr3.flac`, `rd_bl_vl4_rr4.flac`
- `Samples/snare_14/center/oh/`: `sn_center_vl4_rr1.flac`, `sn_center_vl4_rr2.flac`, `sn_center_vl4_rr3.flac`, `sn_center_vl4_rr4.flac`
- `Samples/snare_14/center/top/`: `sn_center_vl4_rr1.flac`, `sn_center_vl4_rr2.flac`, `sn_center_vl4_rr3.flac`, `sn_center_vl4_rr4.flac`
- `Samples/snare_14/rimshot/oh/`: `sn_rims_vl5_rr1.flac`, `sn_rims_vl5_rr2.flac`, `sn_rims_vl5_rr3.flac`, `sn_rims_vl5_rr4.flac`, `sn_rims_vl6_rr1.flac`, `sn_rims_vl6_rr2.flac`, `sn_rims_vl6_rr3.flac`, `sn_rims_vl6_rr4.flac`
- `Samples/snare_14/rimshot/top/`: `sn_rims_vl5_rr1.flac`, `sn_rims_vl5_rr2.flac`, `sn_rims_vl5_rr3.flac`, `sn_rims_vl5_rr4.flac`, `sn_rims_vl6_rr1.flac`, `sn_rims_vl6_rr2.flac`, `sn_rims_vl6_rr3.flac`, `sn_rims_vl6_rr4.flac`
- `Samples/tom_14/center/cl/`: `t14_vl6_rr1.flac`, `t14_vl6_rr2.flac`, `t14_vl6_rr3.flac`, `t14_vl6_rr4.flac`
- `Samples/tom_14/center/oh/`: `t14_vl6_rr1.flac`, `t14_vl6_rr2.flac`, `t14_vl6_rr3.flac`, `t14_vl6_rr4.flac`
- `Samples/tom_18/center/cl/`: `t18_vl8_rr1.flac`, `t18_vl8_rr2.flac`, `t18_vl8_rr3.flac`, `t18_vl8_rr4.flac`
- `Samples/tom_18/center/oh/`: `t18_vl8_rr1.flac`, `t18_vl8_rr2.flac`, `t18_vl8_rr3.flac`, `t18_vl8_rr4.flac`
- `Samples/tom_22/center/cl/`: `t22_vl7_rr1.flac`, `t22_vl7_rr2.flac`, `t22_vl7_rr3.flac`, `t22_vl7_rr4.flac`
- `Samples/tom_22/center/oh/`: `t22_vl7_rr1.flac`, `t22_vl7_rr2.flac`, `t22_vl7_rr3.flac`, `t22_vl7_rr4.flac`

### sfzinstruments/karoryfer.black-and-green-guitars

- `Samples/black/ord/`: `twang_a3_f_rr1.wav`, `twang_a3_f_rr2.wav`, `twang_a4_f_rr1.wav`, `twang_a4_f_rr2.wav`, `twang_a5_f_rr1.wav`, `twang_a5_f_rr2.wav`, `twang_ab3_f_rr1.wav`, `twang_ab3_f_rr2.wav`, `twang_ab4_f_rr1.wav`, `twang_ab4_f_rr2.wav`, `twang_ab5_f_rr1.wav`, `twang_ab5_f_rr2.wav`, `twang_b3_f_rr1.wav`, `twang_b3_f_rr2.wav`, `twang_b4_f_rr1.wav`, `twang_b4_f_rr2.wav`, `twang_b5_f_rr1.wav`, `twang_b5_f_rr2.wav`, `twang_bb3_f_rr1.wav`, `twang_bb3_f_rr2.wav`, `twang_bb4_f_rr1.wav`, `twang_bb4_f_rr2.wav`, `twang_bb5_f_rr1.wav`, `twang_bb5_f_rr2.wav`, `twang_c4_f_rr1.wav`, `twang_c4_f_rr2.wav`, `twang_c5_f_rr1.wav`, `twang_c5_f_rr2.wav`, `twang_d4_f_rr1.wav`, `twang_d4_f_rr2.wav`, `twang_d5_f_rr1.wav`, `twang_d5_f_rr2.wav`, `twang_db4_f_rr1.wav`, `twang_db4_f_rr2.wav`, `twang_db5_f_rr1.wav`, `twang_db5_f_rr2.wav`, `twang_e3_f_rr1.wav`, `twang_e3_f_rr2.wav`, `twang_e4_f_rr1.wav`, `twang_e4_f_rr2.wav`, `twang_e5_f_rr1.wav`, `twang_e5_f_rr2.wav`, `twang_eb4_f_rr1.wav`, `twang_eb4_f_rr2.wav`, `twang_eb5_f_rr1.wav`, `twang_eb5_f_rr2.wav`, `twang_f3_f_rr1.wav`, `twang_f3_f_rr2.wav`, `twang_f4_f_rr1.wav`, `twang_f4_f_rr2.wav`, `twang_f5_f_rr1.wav`, `twang_f5_f_rr2.wav`, `twang_g3_f_rr1.wav`, `twang_g3_f_rr2.wav`, `twang_g4_f_rr1.wav`, `twang_g4_f_rr2.wav`, `twang_g5_f_rr1.wav`, `twang_g5_f_rr2.wav`, `twang_gb3_f_rr1.wav`, `twang_gb3_f_rr2.wav`, `twang_gb4_f_rr1.wav`, `twang_gb4_f_rr2.wav`, `twang_gb5_f_rr1.wav`, `twang_gb5_f_rr2.wav`
- `Samples/black/stac/`: `staccato_a3_rr1.wav`, `staccato_a3_rr2.wav`, `staccato_a3_rr3.wav`, `staccato_a3_rr4.wav`, `staccato_a4_rr1.wav`, `staccato_a4_rr2.wav`, `staccato_a4_rr3.wav`, `staccato_a4_rr4.wav`, `staccato_ab3_rr1.wav`, `staccato_ab3_rr2.wav`, `staccato_ab3_rr3.wav`, `staccato_ab3_rr4.wav`, `staccato_ab4_rr1.wav`, `staccato_ab4_rr2.wav`, `staccato_ab4_rr3.wav`, `staccato_ab4_rr4.wav`, `staccato_b3_rr1.wav`, `staccato_b3_rr2.wav`, `staccato_b3_rr3.wav`, `staccato_b3_rr4.wav`, `staccato_b4_rr1.wav`, `staccato_b4_rr2.wav`, `staccato_b4_rr3.wav`, `staccato_b4_rr4.wav`, `staccato_bb3_rr1.wav`, `staccato_bb3_rr2.wav`, `staccato_bb3_rr3.wav`, `staccato_bb3_rr4.wav`, `staccato_bb4_rr1.wav`, `staccato_bb4_rr2.wav`, `staccato_bb4_rr3.wav`, `staccato_bb4_rr4.wav`, `staccato_c4_rr1.wav`, `staccato_c4_rr2.wav`, `staccato_c4_rr3.wav`, `staccato_c4_rr4.wav`, `staccato_c5_rr1.wav`, `staccato_c5_rr2.wav`, `staccato_c5_rr3.wav`, `staccato_c5_rr4.wav`, `staccato_d4_rr1.wav`, `staccato_d4_rr2.wav`, `staccato_d4_rr3.wav`, `staccato_d4_rr4.wav`, `staccato_d5_rr1.wav`, `staccato_d5_rr2.wav`, `staccato_d5_rr3.wav`, `staccato_d5_rr4.wav`, `staccato_db4_rr1.wav`, `staccato_db4_rr2.wav`, `staccato_db4_rr3.wav`, `staccato_db4_rr4.wav`, `staccato_db5_rr1.wav`, `staccato_db5_rr2.wav`, `staccato_db5_rr3.wav`, `staccato_db5_rr4.wav`, `staccato_e3_rr1.wav`, `staccato_e3_rr2.wav`, `staccato_e3_rr3.wav`, `staccato_e3_rr4.wav`, `staccato_e4_rr1.wav`, `staccato_e4_rr2.wav`, `staccato_e4_rr3.wav`, `staccato_e4_rr4.wav`, `staccato_e5_rr1.wav`, `staccato_e5_rr2.wav`, `staccato_e5_rr3.wav`, `staccato_e5_rr4.wav`, `staccato_eb4_rr1.wav`, `staccato_eb4_rr2.wav`, `staccato_eb4_rr3.wav`, `staccato_eb4_rr4.wav`, `staccato_eb5_rr1.wav`, `staccato_eb5_rr2.wav`, `staccato_eb5_rr3.wav`, `staccato_eb5_rr4.wav`, `staccato_f3_rr1.wav`, `staccato_f3_rr2.wav`, `staccato_f3_rr3.wav`, `staccato_f3_rr4.wav`, `staccato_f4_rr1.wav`, `staccato_f4_rr2.wav`, `staccato_f4_rr3.wav`, `staccato_f4_rr4.wav`, `staccato_g3_rr1.wav`, `staccato_g3_rr2.wav`, `staccato_g3_rr3.wav`, `staccato_g3_rr4.wav`, `staccato_g4_rr1.wav`, `staccato_g4_rr2.wav`, `staccato_g4_rr3.wav`, `staccato_g4_rr4.wav`, `staccato_gb3_rr1.wav`, `staccato_gb3_rr2.wav`, `staccato_gb3_rr3.wav`, `staccato_gb3_rr4.wav`, `staccato_gb4_rr1.wav`, `staccato_gb4_rr2.wav`, `staccato_gb4_rr3.wav`, `staccato_gb4_rr4.wav`

### sfzinstruments/cithara-barbarica

- `Samples/nail/`: `cithara_ab4_nail_rr1.wav`, `cithara_ab4_nail_rr2.wav`, `cithara_b4_nail_rr1.wav`, `cithara_b4_nail_rr2.wav`, `cithara_db5_nail_rr1.wav`, `cithara_db5_nail_rr2.wav`, `cithara_e4_nail_rr1.wav`, `cithara_e4_nail_rr2.wav`, `cithara_e5_nail_rr1.wav`, `cithara_e5_nail_rr2.wav`, `cithara_eb5_nail_rr1.wav`, `cithara_eb5_nail_rr2.wav`, `cithara_gb4_nail_rr1.wav`, `cithara_gb4_nail_rr2.wav`, `cithara_gb5_nail_rr1.wav`, `cithara_gb5_nail_rr2.wav`

### sfzinstruments/karoryfer.growlybass

- `sustain/`: `a2_f_rr1.wav`, `a2_f_rr2.wav`, `a2_f_rr3.wav`, `a3_f_rr2.wav`, `c3_f_rr1.wav`, `c3_f_rr2.wav`, `c3_f_rr3.wav`, `db2_f_rr1.wav`, `db2_f_rr2.wav`, `db2_f_rr3.wav`, `e2_f_rr1.wav`, `e2_f_rr2.wav`, `e2_f_rr3.wav`, `eb3_f_rr1.wav`, `eb3_f_rr2.wav`, `eb3_f_rr3.wav`, `gb2_f_rr1.wav`, `gb2_f_rr2.wav`, `gb2_f_rr3.wav`, `gb3_f_rr1.wav`, `gb3_f_rr2.wav`, `gb3_f_rr3.wav`

### peastman/sso

- `Sonatina Symphonic Orchestra/Samples/Chorus/`: `chorus-male-a#3.wav`, `chorus-male-a3.wav`, `chorus-male-b3.wav`, `chorus-male-c#3.wav`, `chorus-male-c#4.wav`, `chorus-male-c4.wav`, `chorus-male-d#3.wav`, `chorus-male-d#4.wav`, `chorus-male-d3.wav`, `chorus-male-d4.wav`, `chorus-male-e3.wav`, `chorus-male-e4.wav`, `chorus-male-f#3.wav`, `chorus-male-f#4.wav`, `chorus-male-f3.wav`, `chorus-male-f4.wav`, `chorus-male-g#3.wav`, `chorus-male-g3.wav`
- `Sonatina Symphonic Orchestra/Samples/Percussion/`: `chimes-a3.wav`, `cymbal_roll-a-mf.wav`, `tamtam-a.wav`, `tamtam-b.wav`, `timpani-roll-crsc-a1.wav`
