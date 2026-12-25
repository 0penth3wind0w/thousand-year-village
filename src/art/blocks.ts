/**
 * The blocks of the village press, 200 by 120. There are not many, and each is used for whatever it nearly fits, as a
 * small press would. A block goes with the sort of story, never with what is in it, so it cannot say anything that the
 * story does not. A story about an object gets something under a cloth, or the bell when a faith has
 * grown out of it: which object it is must never make any difference here.
 */
import type { Issue, Story } from '../news/types.ts';
import { box, dot, each, hatch, rays, wave, type Cut } from './cut.ts';

const NIGHT: Cut[number] = ['k', box(0, 0, 200, 120)];
/** Dark sky, with the knife marks left in it. */
const sky = (rows: number, step = 6): Cut[number] => ['v', each(rows, (i) => { const y = 6 + i * step, a = (i * 37) % 60, b = 30 + ((i * 53) % 70); return `M${5 + a / 3} ${y}h${b}M${a / 3 + b + 14} ${y}h${Math.max(12, 168 - b - a / 1.5)}`; })];
const SEA: Cut = [['k', box(0, 80, 200, 40)], ['w', `${wave(-6, 88, 9, 24, 7)}${wave(-14, 99, 9, 26, 7)}${wave(-2, 111, 8, 28, 7)}`]];
const house = (x: number, y: number, w: number, h: number): string => `M${x} ${y}v${-h}l${w / 2} ${-h * 0.8}l${w / 2} ${h * 0.8}v${h}z`;
const TABLE: Cut = [['k', 'M22 86H178V94H22ZM34 94h9l-3 26h-8zM157 94h9l2 26h-8z'], ['v', 'M28 90h60M96 90h74']];
const GRASS: Cut[number] = ['h', each(15, (i) => `M${8 + i * 13} ${112 + (i % 3) * 2}l-3-7M${10 + i * 13} ${112 + (i % 3) * 2}v-9M${12 + i * 13} ${112 + (i % 3) * 2}l3-6`)];
const STARS = [[18, 16], [42, 34], [66, 12], [96, 26], [150, 14], [182, 30], [168, 52], [24, 58], [120, 46]].map(([x, y]) => `M${x! - 4} ${y}h8M${x} ${y! - 4}v8`).join('');

export const BLOCKS: Readonly<Record<string, readonly Cut[]>> = {
  /** Every one of these is only a cloth with something under it. */
  cloth: [
    [...TABLE, ['p', 'M58 88Q62 70 70 60Q74 34 98 32Q124 30 130 58Q138 70 146 88L138 86L130 98L120 87L108 100L98 87L84 99L76 86L66 95Z'], ['h', 'M74 60Q72 74 66 88M82 46Q80 68 84 92M92 36Q94 60 98 82M106 36Q104 62 108 94M118 44Q118 66 120 82M126 56Q128 74 132 90M100 40q2 14 0 26M112 46q3 12 1 28'], ['h', hatch(9, 24, 14, 0, 7, 26, 0)], ['h', hatch(9, 176, 14, 0, 7, -26, 0)]],
    [NIGHT, sky(8), ['o', 'M0 92Q60 84 200 90V120H0Z'], ['p', 'M52 94Q58 60 80 52Q92 36 108 46Q134 52 142 78L150 96L138 92L126 100L112 93L98 102L84 94L70 101Z'], ['h', 'M76 58Q66 76 68 94M88 48Q82 72 84 90M100 46Q98 70 98 96M112 50Q114 72 112 90M124 56Q130 76 128 94M94 52q-2 16 0 30M118 62q3 12 2 24'], ['h', 'M30 104h140M46 109h110M66 114h64'], ['w', 'M20 94V62M180 94V62'], ['o', `${dot(20, 58, 6)}${dot(180, 58, 6)}`], ['w', `${rays(10, 20, 58, 9, 16)}${rays(10, 180, 58, 9, 16)}`]],
    [['k', 'M14 78h172v7H14z'], ['k', `${dot(56, 94, 19)}${dot(144, 94, 19)}`], ['o', `${dot(56, 94, 13)}${dot(144, 94, 13)}`], ['l', `${rays(8, 56, 94, 2, 13)}${rays(8, 144, 94, 2, 13)}`], ['b', 'M186 81l12-10'], ['p', 'M44 80Q50 58 64 52Q78 28 100 36Q128 34 136 56Q150 64 156 80Z'], ['h', 'M64 54Q56 66 56 78M78 40Q70 60 74 78M92 36Q90 58 92 78M106 38Q110 58 108 78M120 42Q128 60 126 78M134 56Q142 68 142 78'], ['b', 'M50 68Q100 84 150 66'], ['h', 'M10 114h180M30 118h120']],
  ],
  /** Nobody on it. */
  ship: [
    [NIGHT, sky(4, 5), ['o', dot(152, 34, 15)], ['w', rays(18, 152, 34, 19, 30)], ...SEA, ['o', 'M50 76L58 90H122L136 74Q96 84 50 76Z'], ['w', 'M88 78V20'], ['o', 'M92 22Q124 40 122 70L92 72ZM84 28Q64 50 62 70L84 72Z'], ['h', 'M96 36Q110 48 110 66M96 50Q102 56 102 68M80 42Q72 54 70 66']],
  ],
  sea: [
    [NIGHT, sky(4, 5), ['o', dot(152, 34, 15)], ['w', rays(18, 152, 34, 19, 30)], ...SEA, ['o', 'M50 76L58 90H122L136 74Q96 84 50 76Z'], ['w', 'M88 78V20'], ['o', 'M92 22Q124 40 122 70L92 72ZM84 28Q64 50 62 70L84 72Z'], ['h', 'M96 36Q110 48 110 66M96 50Q102 56 102 68M80 42Q72 54 70 66']],
    [['h', hatch(8, 8, 10, 0, 7, 60, 0)], ['h', hatch(8, 192, 10, 0, 7, -50, 0)], ['k', 'M40 60Q96 78 160 58L146 86H56Z'], ['v', 'M50 67Q98 82 152 65M56 75Q98 86 146 74'], ['l', 'M76 70V48M100 74V44M124 70V48'], ['k', `${dot(76, 42, 6)}${dot(100, 38, 6)}${dot(124, 42, 6)}M68 68V54q8-10 16 0V68zM92 72V50q8-10 16 0V72zM116 68V54q8-10 16 0V68z`], ['l', 'M64 56L34 92M136 56L168 92'], ...SEA],
  ],
  storm: [[NIGHT, ['o', 'M0 26Q14 8 34 18Q48 2 70 14Q92 0 108 16Q130 4 146 18Q170 6 200 24V38Q180 32 168 40Q150 30 136 42Q116 32 100 42Q80 32 64 42Q44 32 30 42Q12 34 0 40Z'], ['h', 'M10 26q10-8 20 0M40 22q12-8 24 2M80 20q12-8 22 2M116 22q10-8 22 2M154 24q12-8 26 0'], ['v', hatch(24, 10, 46, 8, 0, -9, 34)], ['o', 'M120 40L104 66H116L102 92L136 58H122L134 40Z'], ...SEA.slice(1), ['o', 'M20 78l10 18h34l14-14q-28 6-58-4z'], ['w', 'M46 82L58 54']]],
  harvest: [[['h', rays(30, 100, 60, 52, 78)], ['k', 'M70 116Q90 92 88 76H112Q110 92 130 116Z'], ['v', 'M80 112Q94 94 95 80M90 114Q98 96 98 80M110 114Q102 96 102 80M120 112Q106 94 105 80'], ['p', 'M82 68h36v10H82z'], ['l', 'M100 68V22M90 68Q86 44 72 28M110 68Q114 44 128 28M84 68Q74 52 54 44M116 68Q126 52 146 44'],
    ['k', [[100, 22, 0], [72, 28, -28], [128, 28, 28], [54, 44, -56], [146, 44, 56]].map(([x, y, t]) => each(5, (i) => { const a = ((t! - 90) * Math.PI) / 180, px = x! - Math.cos(a) * i * 5, py = y! - Math.sin(a) * i * 5, s = Math.cos(a + 1.2) * 7, u = Math.sin(a + 1.2) * 7, s2 = Math.cos(a - 1.2) * 7, u2 = Math.sin(a - 1.2) * 7; return `${dot(Math.round(px + s * 0.6), Math.round(py + u * 0.6), 3)}${dot(Math.round(px + s2 * 0.6), Math.round(py + u2 * 0.6), 3)}`; })).join('')]]],
  /** Nothing to bring in: frost, blight, or no trees left. */
  blight: [[NIGHT, sky(9, 7), ['o', 'M0 88Q100 78 200 88V120H0Z'], ['h', 'M10 98h54M80 95h60M150 100h44M24 108h70M110 110h64'], ['w', 'M40 90Q42 58 38 44Q34 32 22 36M74 88Q70 62 76 50Q82 38 94 46M112 87Q116 66 110 48Q106 36 94 34M146 88Q144 64 150 54Q156 44 168 52M172 90Q170 76 176 68'], ['o', `${dot(20, 40, 4, 7)}${dot(96, 51, 4, 7)}${dot(92, 39, 4, 7)}${dot(170, 57, 4, 7)}`], ['w', 'M39 66l-10-4M74 68l10-3M113 66l9-5M147 70l-9-4M173 82l8-3'], ['k', `${dot(62, 101, 3, 2)}${dot(128, 103, 3, 2)}${dot(102, 104, 3, 2)}`]]],
  hunger: [[NIGHT, sky(7), ['o', 'M0 82H200V120H0Z'], ['h', 'M0 92h70M84 92h116M0 102h120M134 102h66M20 112h160'], ['k', 'M54 60H146Q142 92 116 96H84Q58 92 54 60Z'], ['p', dot(100, 60, 46, 12)], ['h', 'M66 60q34 12 68 0M76 64q24 7 48 0'], ['v', 'M62 72q8 16 24 20M68 72q8 12 18 15'], ['w', 'M54 60a46 12 0 0 1 92 0'], ['b', 'M156 98L186 88'], ['k', dot(154, 98, 9, 5)]]],
  sickness: [[NIGHT, sky(18), ['o', 'M58 14H142V108H58Z'], ['k', 'M64 20H136V102H64Z'], ['o', 'M68 24H98V60H68ZM102 24H132V60H102ZM68 64H98V98H68ZM102 64H132V98H102Z'], ['k', 'M94 98V72h12V98z'], ['o', 'M100 72q-8-10 0-20q8 10 0 20z'], ['h', 'M100 72q-8-10 0-20q8 10 0 20z'], ['h', rays(16, 100, 62, 15, 30)], ['o', 'M46 106H154V114H46Z'], ['w', 'M30 14v96M42 14v96M158 14v96M170 14v96M30 30h12M30 50h12M30 70h12M30 90h12M158 30h12M158 50h12M158 70h12M158 90h12']]],
  killing: [
    [NIGHT, sky(12), ['o', 'M0 92Q100 78 200 92V120H0Z'], ['h', 'M12 104h60M88 108h90M40 114h70'], ['p', 'M84 88h32v8H84z'], ['p', 'M92 88V54h16v34z'], ['h', 'M96 58v28M104 60v26'], ['w', 'M100 54V46Q92 38 100 30T100 12T94 2'], ['v', 'M106 44q6-8 0-16t2-18']],
  ],
  feud: [
    [['h', hatch(10, 6, 8, 0, 5, 188, 0)], ['k', `${house(10, 108, 66, 38)}${house(124, 108, 66, 38)}`], ['o', `${box(20, 82, 12, 12)}${box(168, 82, 12, 12)}`], ['w', 'M20 88h12M26 82v12M168 88h12M174 82v12M52 108V84H40v24M148 108V84h12v24'], ['v', 'M18 64L43 45L68 64M22 68h42M132 64L157 45L182 64M136 68h42'], ['b', each(5, (i) => `M${84 + i * 8} 112V${78 + (i % 2) * 5}`)], ['l', 'M80 92h40M80 102h40'], ['h', 'M4 114h192']],
  ],
  fire: [[NIGHT, ['v', hatch(12, 6, 8, 0, 9, 22, 0)], ['v', hatch(12, 194, 8, 0, 9, -22, 0)], ['o', 'M42 112Q22 84 44 60Q44 74 52 76Q48 42 74 18Q74 40 86 46Q90 24 108 4Q108 30 122 40Q128 30 126 20Q148 44 144 74Q152 70 154 58Q174 88 158 112Z'], ['k', house(64, 112, 72, 38)], ['o', `${box(76, 86, 14, 14)}M106 112V86h16v26z`], ['h', 'M83 86v14M76 93h14'], ['w', 'M74 66L100 46L126 66'], ['h', 'M52 100q-8-14 0-28M150 104q8-14 2-30M66 60q-4-14 8-26M136 62q4-12-2-24M106 36q-4-10 2-18'], ['h', 'M94 42q-3-6 1-12']]],
  woodfire: [[NIGHT, ['v', hatch(9, 8, 6, 0, 6, 60, 0)], ['v', hatch(9, 192, 6, 0, 6, -60, 0)], ['o', 'M0 112Q-4 78 16 60Q18 74 26 74Q24 42 48 22Q48 44 60 50Q66 26 86 8Q86 34 100 42Q110 22 124 14Q124 38 138 46Q150 34 152 26Q168 46 168 66Q178 62 182 52Q204 76 200 112Z'],
    ['k', 'M36 112V98H22L36 78H28L40 56L52 78H44L58 98H42V112ZM96 112V94H78L95 70H85L100 44L115 70H105L122 94H104V112ZM154 112V100H142L154 82H147L158 62L169 82H162L174 100H160V112Z'], ['w', 'M40 66v24M100 56v30M158 72v20'], ['h', 'M12 104q-4-18 6-32M66 100q-8-18 2-34M134 104q-8-20 2-40M184 104q8-14 2-28M62 60q2-14 14-26M130 50q-4-10 0-20'], ['k', box(0, 112, 200, 8)]]],
  sack: [[TABLE[0]!, TABLE[1]!, ['k', 'M66 86Q46 60 78 42L74 26Q88 32 98 24Q106 32 120 26L114 42Q148 60 130 86Z'], ['w', 'M78 42Q96 50 114 42'], ['v', 'M72 58Q64 70 72 82M82 50Q74 68 82 84M108 50Q118 66 112 82M120 56Q128 68 122 80'], ['o', 'M126 72l12-4l-2 12l-10 4z'], ['k', [[142, 80], [148, 84], [154, 82], [146, 76], [160, 84], [138, 84], [152, 76]].map(([x, y]) => dot(x!, y!, 2.6)).join('')], ['h', hatch(8, 14, 14, 0, 8, 34, 0)], ['h', hatch(6, 186, 14, 0, 8, -34, 0)]]],
  love: [[['h', rays(26, 100, 44, 44, 92, 184, 172)], ['b', 'M0 84Q100 98 200 80'], ['k', 'M52 82Q50 56 70 50Q74 38 86 42L95 47L85 51Q90 72 72 84L44 98L50 84ZM148 82Q150 56 130 50Q126 38 114 42L105 47L115 51Q110 72 128 84L156 98L150 84Z'], ['o', `${dot(80, 46, 1.8)}${dot(120, 46, 1.8)}`], ['v', 'M60 64Q70 62 74 70M58 70Q68 70 70 78M56 78q8 0 10 6M140 64Q130 62 126 70M142 70Q132 70 130 78M144 78q-8 0-10 6'], ['l', 'M66 86v8M72 85v9M128 85v9M134 86v8'], ['h', 'M10 110h60M130 110h60M80 114h40']]],
  chair: [[NIGHT, sky(16), ['o', 'M56 120L80 96H120L144 120Z'], ['p', 'M74 8H126V66H132V78H126V104H118V80H82V104H74V78H68V66H74Z'], ['k', 'M82 16H118V60H82Z'], ['w', 'M91 16V60M100 16V60M109 16V60'], ['h', 'M76 72h48M78 84v16M122 84v16'], ['h', 'M74 112h52M66 117h68']]],
  craft: [[['h', hatch(11, 10, 10, 0, 6, 180, 0)], ['o', 'M50 6H150V84H50Z'], ['k', 'M34 84H166V96H34ZM52 96h14l-5 24H46zM148 96h-14l5 24h15z'], ['v', 'M40 90h50M98 90h60'], ['k', 'M64 24h40v18H64zM80 42h9v40h-9z'], ['v', 'M68 30h30M84 46v32'], ['k', 'M118 20h12v44h-12zM114 64h20v8q-2 10-10 12q-8-2-10-12z'], ['v', 'M122 24v36M118 68h12'], ['l', 'M142 22Q152 50 142 82M142 22V82']]],
  stone: [[NIGHT, ['w', rays(34, 100, 60, 46, 118)], ['o', 'M0 98Q100 84 200 98V120H0Z'], ['p', 'M76 104L80 30Q86 14 102 16Q120 18 122 36L128 104Z'], ['h', 'M86 34Q84 66 82 100M114 30Q118 62 120 98M92 50l14-4M90 62l18 2M94 76l12-3M106 24q8 2 9 10M108 86l-8 10'], ['h', 'M20 110h50M136 110h46M84 114h36']]],
  comet: [
    [NIGHT, ['v', STARS], ['o', dot(138, 30, 9)], ['o', 'M132 24Q80 34 14 74Q82 50 134 38Z'], ['w', 'M128 22Q90 22 40 44M134 42Q96 56 60 80'], ...SEA],
  ],
  whale: [
    [NIGHT, sky(3, 6), ['v', rays(20, 100, 78, 36, 96, 180, 180)], ...SEA.slice(0, 1), ['o', 'M46 84Q60 50 104 54Q136 56 148 76Q160 74 164 58Q172 66 184 58Q180 80 158 88Q120 100 46 84Z'], ['k', dot(68, 74, 2.6)], ['h', 'M54 82Q70 88 86 80M92 88Q92 74 84 68M100 60q20 0 36 12M104 66q14 0 24 8M60 86q30 6 60 2'], ['w', 'M92 50Q88 34 78 34M92 50Q96 32 108 34'], SEA[1]!],
  ],
  moon: [[NIGHT, ['v', rays(40, 100, 44, 36, 110)], ['o', dot(100, 44, 28)], ['h', 'M86 30q8 4 6 12M108 26q-4 8 4 14M92 56q8-4 16 2M80 46h6M116 48q4 4 2 8'], ...SEA, ['o', 'M88 84h24l-4 4H92zM84 95h32l-6 4H92zM78 106h44l-8 5H88z']]],
  feat: [[['h', rays(30, 104, 40, 30, 92, 0)], ['k', 'M0 120Q50 112 74 84Q92 62 104 60Q118 62 132 82Q154 110 200 116V120Z'], ['v', 'M40 114Q70 100 88 76M66 116Q92 98 100 72M112 72Q120 96 146 114M106 84Q110 104 122 116'], ['k', `${dot(104, 30, 5)}M98 62V42q0-6 6-6t6 6v20h-4V50h-4v12z`], ['l', 'M99 42L86 28M109 42L122 28']]],
  bell: [
    [['h', rays(28, 100, 58, 50, 84)], ['k', 'M62 92Q74 80 74 52Q76 26 100 24Q124 26 126 52Q126 80 138 92Z'], ['k', `${dot(100, 100, 8)}M58 90h84v7H58z`], ['l', dot(100, 16, 7)], ['w', 'M76 70h48M72 78h56'], ['v', 'M84 34Q80 48 81 62M90 32Q87 46 87 62M120 44q2 10 2 18']],
  ],
  fireside: [
    [NIGHT, sky(8), ['o', 'M60 100Q44 78 64 62Q64 72 72 72Q70 44 98 24Q96 46 110 52Q116 44 114 36Q136 58 126 78Q134 76 136 66Q152 86 138 100Z'], ['k', 'M86 98Q78 84 92 74Q94 62 104 56Q102 72 114 80Q120 92 112 98Z'], ['o', 'M0 98H200V120H0Z'], ['b', 'M58 108L140 96M58 96L140 108'], ['k', 'M8 104V78q4-14 16-14t16 14v26zM192 104V78q-4-14-16-14t-16 14v26z'], ['o', `${dot(24, 54, 8)}${dot(176, 54, 8)}`], ['w', 'M34 76q6 10 4 26M166 76q-6 10-4 26M8 104V78q4-14 16-14t16 14v26M192 104V78q-4-14-16-14t-16 14v26'], ['h', 'M20 114h60M120 114h60']],
  ],
  notice: [
    [['h', hatch(9, 6, 8, 0, 7, 188, 0)], ['k', 'M92 30h16v90H92z'], ['v', 'M97 80v34M103 84v30'], ['p', 'M52 14L146 10L150 74L56 78Z'], ['h', 'M64 28l70-3M64 36l74-3M65 44l58-3M66 52l72-3M66 60l64-3M68 68l40-2'], ['k', `${dot(100, 17, 3)}${dot(103, 71, 3)}`], GRASS],
  ],
  door: [[NIGHT, ['v', `${hatch(10, 6, 8, 0, 11, 44, 0)}${hatch(10, 194, 8, 0, 11, -44, 0)}${each(9, (i) => `M${20 + (i % 2) * 14} ${8 + i * 11}v11M${180 - (i % 2) * 14} ${8 + i * 11}v11`)}`], ['p', 'M60 120V34Q62 6 100 6Q138 6 140 34V120Z'], ['h', 'M76 18V118M92 10V118M108 10V118M124 18V118'], ['k', 'M54 42h92v9H54zM54 84h92v9H54z'], ['v', 'M60 46h78M62 88h72'], ['l', dot(128, 68, 5)]]],
  family: [[['h', hatch(9, 8, 8, 0, 8, 40, 0)], ['h', hatch(9, 192, 8, 0, 8, -40, 0)], ['k', 'M54 50L66 92H134L146 50Z'], ['w', 'M62 58h76M65 68h70M68 78h64M80 56v34M100 56v34M120 56v34'], ['p', 'M58 50Q62 36 82 40Q100 30 142 50Z'], ['h', 'M76 44q20-4 50 4'], ['k', 'M60 92Q56 28 28 22Q40 14 58 26Q70 40 72 92Z'], ['b', 'M40 92Q100 124 160 92'], ['h', 'M30 117h140']]],
  founding: [[['h', hatch(10, 6, 8, 0, 6, 188, 0)], ['o', 'M96 6h70v34H96z'], ['p', 'M104 26Q118 8 132 22Q148 6 164 14Q150 18 142 28Q150 32 152 38Q134 38 126 30Q114 24 104 26Z'], ['k', 'M22 78L34 98H112L128 74Q76 90 22 78Z'], ['v', 'M36 86Q78 96 118 82'], ['k', each(5, (i) => `${dot(44 + i * 14, 62 + (i % 2) * 3, 4.5)}M${38 + i * 14} 84V${74 + (i % 2) * 2}q6-8 12 0V84z`)], ['k', 'M130 120Q140 96 200 88V120Z'], ['v', 'M146 108q20-10 50-12M150 114q20-8 46-10'], ['l', `${wave(-6, 106, 6, 24, 7)}${wave(4, 116, 5, 24, 7)}`]]],
  bread: [[...TABLE, ['k', 'M54 86Q46 50 100 46Q154 50 146 86Z'], ['w', 'M78 54Q70 64 76 74M100 50Q92 62 98 74M122 54Q114 64 120 74'], ['v', 'M60 78Q100 88 140 78M62 68q2-8 8-12'], ['l', 'M80 36q-6-8 0-14t0-14M100 34q-6-8 0-14t0-14M120 36q-6-8 0-14t0-14'], ['h', hatch(8, 12, 14, 0, 8, 34, 0)], ['h', hatch(8, 188, 14, 0, 8, -34, 0)]]],
  /** Somebody opened a door, or stood in one. */
  open: [[NIGHT, sky(18), ['o', 'M70 100V24H130V100L176 120H24Z'], ['h', 'M78 104L52 118M90 104L78 118M110 104L122 118M122 104L148 118'], ['p', 'M130 24L164 10V116L130 100Z'], ['h', 'M139 24V102M148 20V106M157 17V110'], ['k', dot(137, 64, 2.4)], ['l', 'M70 100V24H130'], ['h', rays(16, 100, 52, 13, 26)], ['k', 'M94 44h12l3 16h-18zM97 60h6v4h-6z'], ['l', 'M100 24V38M95 44q5-8 10 0']]],
  /** Whoever was here before. */
  bones: [[['h', hatch(8, 8, 10, 0, 6, 50, 0)], ['h', hatch(8, 192, 10, 0, 6, -50, 0)], ['p', 'M100 14Q138 16 136 52Q136 66 126 70V88H74V70Q64 66 64 52Q62 16 100 14Z'], ['k', `${dot(84, 50, 10, 11)}${dot(116, 50, 10, 11)}M100 62l6 11h-12z`], ['l', 'M84 78v12M94 80v10M106 80v10M116 78v12'], ['h', 'M76 28q8-8 18-9M72 38q1-5 4-8M120 24l4 8l-5 4l5 7'], ['k', 'M0 120V96Q30 86 62 88Q100 82 138 88Q172 86 200 98V120Z'], ['v', 'M12 104h40M64 98h60M140 102h48M30 112h70M116 112h60'], ['h', 'M40 86l-3-8M44 86v-10M48 86l3-7M150 86l-3-8M154 86v-10M158 86l3-7']]],
  landslide: [[NIGHT, sky(6), ['o', 'M0 40Q40 10 84 30Q110 50 124 84L200 100V120H0Z'], ['h', 'M10 52Q40 30 76 42M14 66Q50 46 92 62M12 82Q60 66 108 86M16 98Q70 86 130 102M30 112h110'], ['p', 'M100 34l18-4l8 14l-12 12l-16-6zM132 58l14-2l6 12l-12 8l-10-8zM150 82l16-6l12 10l-6 12l-18 0zM112 70l10-2l4 8l-8 6z'], ['h', 'M106 40l10 8M138 62l8 6M158 86l12 4'], ['w', 'M96 22l-14-8M130 48l-10-14M154 70l-8-14M172 74l-4-14']]],
};

/** Which block for which sort of story. */
export const FITS: Readonly<Record<string, string>> = {
  find: 'cloth', keepsake: 'cloth', riddle: 'cloth', sea: 'sea', wreck: 'storm', storm: 'storm', harvest: 'blight', land: 'blight', hunger: 'hunger', sickness: 'sickness', killing: 'killing', war: 'feud', feud: 'feud', fire: 'fire',
  theft: 'sack', debt: 'sack', love: 'love', judgment: 'chair', politics: 'chair', craft: 'craft', stone: 'stone', feat: 'feat', wonder: 'moon', custom: 'bell', faith: 'bell', legend: 'fireside', taboo: 'door', blame: 'door',
  family: 'family', founding: 'founding', kindness: 'open', peace: 'open', landslide: 'landslide',
};
/** Where the sort alone would often be the wrong picture, the slot the story was written from says more. */
const CLOSER: readonly (readonly [kind: string, slot: RegExp, block: string])[] = [
  ['wonder', /^new\.ashore-ship/, 'ship'], ['wonder', /^new\.ashore/, 'whale'], ['wonder', /^new\.sign-comet/, 'comet'], ['wonder', /^new\.sign-fire/, 'woodfire'], ['wonder', /^new\.sign-old-bones/, 'bones'],
  ['kindness', /^(new|old)\.fed/, 'bread'], ['hunger', /^(new|old)\.guarded/, 'harvest'], ['feat', /^new\.feat-(swim|row)/, 'sea'],
  ['custom', /^rule\.share-food/, 'bread'], ['custom', /^rule\.(thing-feast|keep-fire)/, 'fireside'], ['custom', /^rule\.(shun|punish|must)/, 'notice'],
];

/** Kinds that keep their block even when what is told of them is a marvel. */
const FIRM = new Set(['find', 'keepsake', 'riddle', 'custom', 'faith']);
export const nameOfBlock = (s: Story): string => (!FIRM.has(s.kind) && /^marvel\./.test(s.fragments?.[0] ?? '') ? 'fireside' : null) ?? CLOSER.find(([kind, slot]) => kind === s.kind && s.fragments?.some((f) => slot.test(f)))?.[2] ?? FITS[s.kind] ?? '';

/** The block above the lead. A hungry paper has none: it saves the ink. */
export function blockFor(issue: Issue): Cut | null {
  const lead = issue.stories[0], set = lead && BLOCKS[nameOfBlock(lead)];
  return !set || issue.paper.voice === 'hungry' ? null : set[issue.number % set.length]!;
}
