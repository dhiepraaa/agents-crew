import type { Register } from 'claude-code'

// Replaces savvy-progress's pixel crab with a pixel construction worker.
// The crab is drawn inside SVG strings as
//   <g class="c-<tier>[ run]"><g class="bd">…props…</g><g class="la">…</g><g class="lb">…</g></g>
// This mod keeps that wrapper and the class names (bd, la, lb, it, gl, pan,
// egg, flag, ant, star), so savvy-progress's own CSS still animates each role.

type Fill = (x: number, y: number, w: number, h: number, c: string, cls?: string) => void

const INK = '#1F1E1D'
const SKIN = '#E3A878'
const VEST = '#F26B1D'
const REFL = '#E9ECEF'
const SHIRT = '#2F5D8A'
const PANTS = '#2F4A6B'
const BOOT = '#3A2A1E'

const TIER_COLOR: Record<string, string> = {
  fable: '#7F77DD', heavy: '#D85A30', careful: '#1D9E75', medium: '#378ADD', light: '#BA7517', explore: '#5F5E5A', other: '#888780',
}

const stamp = (f: Fill, x: number, y: number, rows: string[], map: Record<string, string>, cls?: string): void =>
  rows.forEach((row, dy) => [...row].forEach((ch, dx) => { const c = map[ch]; if (c) f(x + dx, y + dy, 1, 1, c, cls) }))

// Hard hat: dome, centre ridge, brim.
const helmet = (f: Fill, c: string, ridge: string): void => {
  f(12, 3, 6, 1, c)
  f(11, 4, 8, 3, c)
  f(10, 5, 1, 2, c); f(19, 5, 1, 2, c)
  f(14, 3, 2, 4, ridge)
  f(9, 7, 12, 1, c)
}

// The worker. `armFront` raises the front arm; `armCls` lets it move with a prop.
const worker = (f: Fill, hat: string, ridge: string, badge: string, armFront = 0, armCls?: string, face = true): void => {
  helmet(f, hat, ridge)
  // head
  f(11, 8, 8, 4, SKIN)
  if (face) { f(13, 9, 1, 2, INK); f(16, 9, 1, 2, INK); f(14, 11, 2, 1, '#B97B55') }
  // back arm
  f(7, 12, 3, 6, SHIRT); f(7, 18, 3, 1, SKIN)
  // torso: safety vest with reflective tape
  f(10, 12, 10, 8, VEST)
  f(10, 17, 10, 1, REFL)
  f(12, 12, 1, 5, REFL); f(17, 12, 1, 5, REFL)
  f(14, 13, 2, 2, badge)
  // front arm
  f(20, 12 + armFront, 3, 6, SHIRT, armCls); f(20, 18 + armFront, 3, 1, SKIN, armCls)
  // hips
  f(10, 20, 10, 3, PANTS)
  // legs + boots step in two pairs
  f(10, 23, 3, 3, PANTS, 'la'); f(10, 26, 4, 1, BOOT, 'la')
  f(17, 23, 3, 3, PANTS, 'lb'); f(16, 26, 4, 1, BOOT, 'lb')
}

const ROLES: Record<string, (f: Fill, t: string) => void> = {
  // Fable (floats): site manager in a man-lift basket; the beacon and spark blink.
  fable: (f, t) => {
    worker(f, '#F4F4F2', '#FFFFFF', t)
    f(4, 18, 22, 1, '#8E929A')
    f(4, 19, 1, 8, '#8E929A'); f(25, 19, 1, 8, '#8E929A')
    f(5, 21, 20, 6, '#F5A623'); f(5, 23, 20, 1, INK)
    f(4, 14, 1, 4, '#8E929A'); f(3, 12, 3, 2, '#FF8A00', 'ant')
    f(27, 3, 1, 3, '#F5C542', 'star'); f(26, 4, 3, 1, '#F5C542', 'star')
  },
  // Heavy: QC inspector, blue hat; the magnifier sweeps and glints.
  heavy: (f, t) => {
    worker(f, '#2F6FD1', '#5B91E6', t, -4, 'it')
    stamp(f, 22, 1, ['.kkk.', 'k...k', 'k...k', 'k...k', '.kkk.'], { k: '#3A3A3C' }, 'it')
    f(23, 2, 3, 3, 'rgba(169,214,245,.75)', 'it'); f(24, 6, 1, 3, '#7A4A26', 'it'); f(23, 2, 1, 1, '#fff', 'gl')
  },
  // Careful: mechanical fitter, yellow hat; the wrench turns a bolt.
  careful: (f, t) => {
    worker(f, '#F5C542', '#FBE08A', t)
    stamp(f, 3, 14, ['.s.s', 'sss.', '.s..', '.s..', '.s..'], { s: '#8E929A' }, 'it')
  },
  // Medium: welder with a dark visor; the torch tilts and the spark hops.
  medium: (f, t) => {
    worker(f, '#F5C542', '#FBE08A', t, -4, 'pan', false)
    f(11, 8, 8, 4, '#3A3F45'); f(12, 9, 6, 1, '#7FD3FF')
    f(22, 7, 6, 2, '#4A4A48', 'pan'); f(27, 6, 1, 1, '#9AA0A6', 'pan')
    f(28, 4, 1, 1, '#FFB627', 'egg'); f(27, 3, 1, 1, '#FFF3C4', 'egg'); f(29, 5, 1, 1, '#FF7A00', 'egg')
  },
  // Light: HSE officer, green hat; runs with a red-white flag.
  light: (f, t) => {
    worker(f, '#2E9D5B', '#5CC285', t, -4)
    f(23, 0, 1, 10, '#8E929A')
    stamp(f, 24, 0, ['rwrw', 'wrwr', 'rwrw'], { r: '#D63B2F', w: '#F8F6F1' }, 'flag')
  },
  // Explore: surveyor with a levelling staff that sways.
  explore: (f, t) => {
    worker(f, '#F26B1D', '#FF9A55', t)
    stamp(f, 24, 2, ['r', 'r', 'w', 'w', 'r', 'r', 'w', 'w', 'r', 'r', 'w', 'w', 'r', 'r', 'w', 'w', 'k'], { r: '#D63B2F', w: '#F8F6F1', k: '#5A5A58' }, 'it')
  },
  other: f => worker(f, '#F5C542', '#FBE08A', '#888780'),
}

// ---------- Animation Studio team (matched by agent name) ----------

type Look = { hair: string; shirt: string; pants?: string; armFront?: number; armCls?: string; glasses?: boolean }

// A studio crew member: hair instead of a hard hat, plain shirt.
const person = (f: Fill, o: Look): void => {
  f(11, 5, 8, 2, o.hair); f(10, 6, 1, 3, o.hair); f(19, 6, 1, 3, o.hair)
  f(11, 7, 8, 5, SKIN); f(11, 7, 8, 1, o.hair)
  f(13, 9, 1, 2, INK); f(16, 9, 1, 2, INK); f(14, 11, 2, 1, '#B97B55')
  if (o.glasses) { f(12, 9, 3, 1, INK); f(15, 9, 3, 1, INK); f(12, 8, 1, 2, INK); f(17, 8, 1, 2, INK) }
  f(7, 12, 3, 6, o.shirt); f(7, 18, 3, 1, SKIN)
  f(10, 12, 10, 8, o.shirt)
  const af = o.armFront ?? 0
  f(20, 12 + af, 3, 6, o.shirt, o.armCls); f(20, 18 + af, 3, 1, SKIN, o.armCls)
  const pants = o.pants ?? '#34384A'
  f(10, 20, 10, 3, pants)
  f(10, 23, 3, 3, pants, 'la'); f(10, 26, 4, 1, BOOT, 'la')
  f(17, 23, 3, 3, pants, 'lb'); f(16, 26, 4, 1, BOOT, 'lb')
}

const STUDIO: Record<string, (f: Fill) => void> = {
  // Director: beret and black shirt; the clapperboard snaps.
  'studio-director': f => {
    person(f, { hair: '#3B2A20', shirt: '#2A2A2E', armFront: -4 })
    f(10, 4, 9, 2, '#A3202E'); f(14, 3, 1, 1, '#A3202E')
    f(22, 7, 6, 4, '#2A2A2E'); f(22, 8, 6, 1, '#F8F6F1')
    stamp(f, 22, 5, ['wkwkwk', 'kwkwkw'], { w: '#F8F6F1', k: '#2A2A2E' }, 'clap')
  },
  // Story writer: glasses, teal shirt; the pencil scribbles on the page.
  'story-writer': f => {
    person(f, { hair: '#5A3A22', shirt: '#1F8A84', glasses: true })
    f(21, 13, 6, 7, '#F8F6F1'); f(22, 15, 4, 1, '#B8BCC4'); f(22, 17, 4, 1, '#B8BCC4')
    f(26, 10, 1, 4, '#F5C542', 'pen'); f(26, 14, 1, 1, INK, 'pen')
  },
  // Art director: striped shirt, red scarf; the brush sways over the palette.
  'art-director': f => {
    person(f, { hair: '#1F1E1D', shirt: '#F8F6F1', armFront: -4 })
    for (let y = 13; y < 20; y += 2) f(10, y, 10, 1, '#3D5A99')
    f(10, 12, 10, 1, '#D63B2F')
    stamp(f, 2, 16, ['.tttt.', 'trtbtt', 'ttgtyt', '.tttt.'], { t: '#D9B98C', r: '#D63B2F', b: '#2F6FD1', g: '#2E9D5B', y: '#F5C542' })
    f(23, 2, 1, 7, '#7A4A26', 'brush'); f(23, 1, 1, 1, '#D63B2F', 'brush')
  },
  // Animator: purple hoodie with a tablet; the screen flickers, the stylus draws.
  animator: f => {
    person(f, { hair: '#2A1C14', shirt: '#6A4FC4' })
    f(17, 13, 9, 6, '#26262A'); f(18, 14, 7, 4, '#7FD3FF', 'scr'); f(20, 15, 2, 2, '#F26B1D', 'scr')
    f(25, 10, 1, 4, '#C9CCD2', 'pen')
  },
  // Sound & voice: headphones and a mic on a stand; sound waves pulse.
  'sound-voice': f => {
    person(f, { hair: '#4A2E1C', shirt: '#2E9D5B' })
    f(10, 4, 10, 1, '#5A5A58'); f(9, 5, 1, 3, '#5A5A58'); f(20, 5, 1, 3, '#5A5A58')
    f(9, 8, 2, 3, '#2A2A2E'); f(19, 8, 2, 3, '#2A2A2E')
    f(25, 13, 1, 14, '#8E929A'); f(23, 27, 5, 1, '#5A5A58')
    f(24, 9, 3, 4, '#3A3A3C'); f(24, 10, 3, 1, '#8E929A')
    f(28, 9, 1, 3, '#F26B1D', 'wave'); f(29, 8, 1, 5, '#F26B1D', 'wav2')
  },
  // Editor & post: dark green shirt; the film reel spins.
  'editor-post': f => {
    person(f, { hair: '#1F1E1D', shirt: '#2D5A3D', armFront: -4 })
    stamp(f, 22, 3, ['.kkkkk.', 'kkwkwkk', 'kwkkkwk', 'kkk.kkk', 'kwkkkwk', 'kkwkwkk', '.kkkkk.'], { k: '#3A3A3C', w: '#C9CCD2' }, 'reel')
  },
  // QC reviewer: glasses, maroon shirt, clipboard; the tick blinks.
  'qc-reviewer': f => {
    person(f, { hair: '#6B4A2E', shirt: '#8A2D3B', glasses: true })
    f(21, 12, 6, 8, '#9A6A3A'); f(22, 13, 4, 6, '#F8F6F1'); f(23, 11, 2, 1, '#8E929A')
    stamp(f, 22, 14, ['...g', '..g.', 'g.g.', '.g..'], { g: '#2E9D5B' }, 'chk')
  },
  // Channel strategist: yellow shirt with a megaphone; the chart bars grow.
  'channel-strategist': f => {
    person(f, { hair: '#3B2A20', shirt: '#E8B923', armFront: -4 })
    stamp(f, 22, 5, ['....rr', '..rrrr', 'rrrrrr', '..rrrr', '....rr'], { r: '#D63B2F' })
    f(1, 7, 1, 3, '#2E9D5B', 'bars'); f(3, 5, 1, 5, '#2E9D5B', 'bars'); f(5, 2, 1, 8, '#2E9D5B', 'bars'); f(0, 10, 7, 1, '#5A5A58')
  },
}

// ---------- Construction project team (matched by agent name) ----------
const NAVY = '#1F4E9C'
const WHITE_HAT = '#F4F4F2'
const WHITE_RIDGE = '#FFFFFF'

Object.assign(STUDIO, {
  // Project manager: white hat and a dark suit with tie, walkie-talkie; the signal pulses.
  'project-manager': (f: Fill) => {
    worker(f, WHITE_HAT, WHITE_RIDGE, NAVY, -4)
    const SUIT = '#2B3245'
    f(7, 12, 3, 6, SUIT); f(10, 12, 10, 8, SUIT)
    f(13, 12, 4, 3, '#F8F6F1'); f(14, 12, 2, 6, '#C0392B'); f(13, 15, 1, 4, '#1E2433'); f(16, 15, 1, 4, '#1E2433')
    f(18, 14, 1, 1, '#F8F6F1')
    f(20, 8, 3, 6, SUIT, undefined); f(20, 14, 3, 1, SKIN)
    f(10, 20, 10, 3, SUIT)
    f(10, 23, 3, 3, SUIT, 'la'); f(17, 23, 3, 3, SUIT, 'lb')
    f(22, 5, 3, 5, '#2A2A2E'); f(23, 2, 1, 3, '#2A2A2E'); f(22, 6, 3, 1, '#7FD3FF')
    f(26, 4, 1, 3, '#2E9D5B', 'wave'); f(28, 3, 1, 5, '#2E9D5B', 'wav2')
  },
  // Engineer: blue hat with an open laptop; the screen flickers as it calculates.
  engineer: (f: Fill) => {
    worker(f, '#2F6FD1', '#5B91E6', NAVY)
    f(19, 10, 9, 7, '#3A3A3C'); f(20, 11, 7, 5, '#7FD3FF', 'scr')
    f(21, 12, 4, 1, '#1F4E9C'); f(21, 14, 3, 1, '#1F4E9C')
    f(18, 17, 11, 2, '#8E929A'); f(19, 17, 9, 1, '#B8BCC4')
  },
  // HRD: white hat, ID card; the approval tick blinks.
  hrd: (f: Fill) => {
    worker(f, WHITE_HAT, WHITE_RIDGE, NAVY, -4)
    f(22, 4, 6, 7, '#F8F6F1'); f(22, 4, 6, 1, NAVY); f(23, 6, 2, 2, '#C99A72'); f(25, 6, 2, 1, '#8E929A'); f(25, 8, 2, 1, '#8E929A')
    stamp(f, 24, 9, ['...g', 'g.g.', '.g..'], { g: '#2E9D5B' }, 'chk')
  },
  // Procurement: yellow hat carrying a material box that bounces.
  procurement: (f: Fill) => {
    worker(f, '#F5C542', '#FBE08A', NAVY)
    f(19, 12, 8, 6, '#B07A42', 'hop'); f(22, 12, 2, 6, '#D9B98C', 'hop'); f(19, 14, 8, 1, '#8A5A2E', 'hop')
  },
  // HSE: red hat beside a traffic cone; its beacon flashes.
  hse: (f: Fill) => {
    worker(f, '#D63B2F', '#E86A5F', NAVY)
    stamp(f, 23, 18, ['..oo..', '..ww..', '.oooo.', '.wwww.', 'oooooo', 'kkkkkk'], { o: '#F26B1D', w: '#F8F6F1', k: '#3A3A3C' })
    f(25, 16, 2, 2, '#FF3B30', 'wave')
  },
  // Project control: white hat with a tablet showing the S-curve; Gantt bars move.
  'project-control': (f: Fill) => {
    worker(f, WHITE_HAT, WHITE_RIDGE, NAVY)
    f(18, 13, 9, 6, '#26262A'); f(19, 14, 7, 4, '#EAF4FF', 'scr')
    stamp(f, 19, 14, ['......r', '....rr.', '..rr...', 'rr.....'], { r: '#D63B2F' })
    f(1, 8, 4, 1, '#378ADD', 'bars'); f(2, 10, 4, 1, '#1D9E75', 'bars'); f(3, 12, 3, 1, '#E8B923', 'bars')
  },
  // Finance: white hat, calculator; the coin stack rises and falls.
  finance: (f: Fill) => {
    worker(f, WHITE_HAT, WHITE_RIDGE, NAVY)
    f(20, 13, 6, 7, '#3A3A3C'); f(21, 14, 4, 2, '#9FE0A8', 'scr')
    stamp(f, 21, 17, ['w.w.', '.w.w'], { w: '#C9CCD2' })
    f(1, 15, 4, 1, '#F5C542', 'bars'); f(1, 13, 4, 1, '#E0A800', 'bars'); f(1, 11, 4, 1, '#F5C542', 'bars'); f(1, 16, 4, 2, '#E0A800')
  },
  // SDCC: document controller with binders; the stamp comes down.
  sdcc: (f: Fill) => {
    worker(f, WHITE_HAT, WHITE_RIDGE, NAVY)
    f(21, 16, 7, 2, '#2B5BB8'); f(21, 18, 7, 2, '#D63B2F'); f(21, 14, 7, 2, '#2E9D5B')
    f(23, 9, 3, 2, '#7A4A26', 'stamp'); f(22, 11, 5, 2, '#B23A3A', 'stamp')
  },
  // Architect: blue hat holding a floor-plan drawing; the pencil sketches on it.
  arsitek: (f: Fill) => {
    worker(f, '#2F6FD1', '#5B91E6', NAVY)
    f(20, 11, 8, 9, '#F8F6F1'); f(20, 11, 8, 1, '#8E929A')
    stamp(f, 21, 12, ['bbbbbb', 'b..b.b', 'b..b.b', 'bbb..b', 'b....b', 'bbbbbb'], { b: '#2B5BB8' })
    f(28, 8, 1, 4, '#F5C542', 'pen'); f(28, 12, 1, 1, INK, 'pen')
  },
})

// ---------- Game development team (matched by agent name) ----------

// A cap with its brim to one side, in the role's colour.
const cap = (f: Fill, c: string, dark: string, back = false): void => {
  f(11, 4, 8, 1, c); f(10, 5, 10, 3, c); f(14, 4, 2, 1, dark)
  f(back ? 6 : 19, 7, 5, 1, dark)
}

Object.assign(STUDIO, {
  // Game producer: purple cap; a task board whose last card hops into place.
  'game-producer': (f: Fill) => {
    person(f, { hair: '#3B2A20', shirt: '#4B3A8C', armFront: -4 })
    cap(f, '#7F5AF0', '#5B3CC4')
    f(21, 1, 9, 9, '#3A3A3C'); f(22, 2, 7, 7, '#F8F6F1'); f(24, 2, 1, 7, '#B8BCC4'); f(27, 2, 1, 7, '#B8BCC4')
    f(22, 3, 2, 2, '#D63B2F'); f(22, 6, 2, 2, '#E8B923'); f(25, 3, 2, 2, '#378ADD')
    f(28, 6, 1, 2, '#2E9D5B', 'hop'); f(25, 6, 2, 2, '#2E9D5B', 'hop')
  },
  // Game designer: orange beanie; a big die bounces in the hand.
  'game-designer': (f: Fill) => {
    person(f, { hair: '#5A3A22', shirt: '#1F8A84' })
    f(14, 2, 2, 1, '#F8F6F1'); f(12, 3, 6, 1, '#F26B1D'); f(11, 4, 8, 2, '#F26B1D'); f(10, 6, 10, 2, '#C24E0E')
    stamp(f, 21, 10, ['.sssssss.', 'swwwwwwws', 'swkwwwkws', 'swwwwwwws', 'swwwkwwws', 'swwwwwwws', 'swkwwwkws', 'swwwwwwws', '.sssssss.'], { w: '#F8F6F1', k: '#D63B2F', s: '#8E929A' }, 'hop')
  },
  // Game programmer: hood up; green code flickers on a black laptop.
  'game-programmer': (f: Fill) => {
    person(f, { hair: '#1F1E1D', shirt: '#3E4C63' })
    f(11, 4, 8, 2, '#3E4C63'); f(9, 5, 2, 7, '#3E4C63'); f(19, 5, 2, 7, '#3E4C63'); f(11, 6, 8, 1, '#2C374A')
    f(18, 11, 11, 7, '#8E929A'); f(19, 12, 9, 5, '#101418'); f(17, 18, 13, 1, '#5A5A58')
    f(20, 13, 3, 1, '#4ADE80', 'scr'); f(21, 14, 5, 1, '#7FD3FF', 'scr'); f(21, 15, 3, 1, '#4ADE80', 'scr')
  },
  // Game artist: pink hair; the stylus draws a pixel monster on a canvas.
  'game-artist': (f: Fill) => {
    person(f, { hair: '#E0559A', shirt: '#F2C14E' })
    f(9, 7, 2, 5, '#E0559A'); f(19, 7, 2, 5, '#E0559A')
    f(20, 11, 9, 9, '#7A4A26'); f(21, 12, 7, 7, '#1B1B3A')
    stamp(f, 21, 13, ['..m.m..', '.mmmmm.', 'mmkmkmm', 'm.mmm.m', '..m.m..'], { m: '#4ADE80', k: '#F8F6F1' })
    f(28, 7, 1, 4, '#378ADD', 'pen'); f(28, 11, 1, 1, '#E0559A', 'pen')
  },
  // Game audio: cat-ear headset; a music note hops and the sound waves pulse.
  'game-audio': (f: Fill) => {
    person(f, { hair: '#2A1C14', shirt: '#D9622B' })
    f(10, 4, 10, 1, '#22B8CF'); f(9, 5, 1, 3, '#22B8CF'); f(20, 5, 1, 3, '#22B8CF')
    f(10, 2, 1, 2, '#22B8CF'); f(11, 3, 1, 1, '#22B8CF'); f(19, 2, 1, 2, '#22B8CF'); f(18, 3, 1, 1, '#22B8CF')
    f(8, 8, 3, 3, '#0E7C8C'); f(19, 8, 3, 3, '#0E7C8C')
    stamp(f, 23, 11, ['.ccccc', '.ccccc', '.c...c', '.c...c', 'cc..cc', 'cc..cc'], { c: '#22B8CF' }, 'hop')
    f(5, 8, 1, 3, '#F26B1D', 'wave'); f(3, 7, 1, 5, '#F26B1D', 'wav2')
  },
  // Game QA: red cap worn backwards, gamepad in hand; the bug it found blinks.
  'game-qa': (f: Fill) => {
    person(f, { hair: '#6B4A2E', shirt: '#3B78C9' })
    cap(f, '#D63B2F', '#A3202E', true)
    stamp(f, 17, 14, ['.ggggggggg.', 'ggwgggggrgg', 'gwwwgggygbg', 'ggwggggggg.', 'ggg.....ggg'], { g: '#3A3A3C', w: '#F8F6F1', r: '#FF5A4F', y: '#F5C542', b: '#7FD3FF' })
    stamp(f, 22, 2, ['g.....g', '.g.g.g.', '..ggg..', 'g.rrr.g', '.rkrkr.', 'grrrrrg', '.rkrkr.', 'g.rrr.g'], { g: '#8E929A', k: '#1F1E1D', r: '#D63B2F' }, 'wave')
  },
})

// ---------- Claude Code's own agents: the pixel Clawd with a prop ----------
const CLAY = '#D97757'

const clawd = (f: Fill, armFront = 0, armCls?: string): void => {
  f(7, 10, 16, 12, CLAY)
  f(3, 14, 4, 4, CLAY)
  f(23, 14 + armFront, 4, 4, CLAY, armCls)
  f(9, 12, 2, 2, INK); f(19, 12, 2, 2, INK)
  f(7, 22, 2, 4, CLAY, 'la'); f(17, 22, 2, 4, CLAY, 'la')
  f(11, 22, 2, 4, CLAY, 'lb'); f(21, 22, 2, 4, CLAY, 'lb')
}

Object.assign(STUDIO, {
  // Claude: plain Clawd with a blinking spark.
  claude: (f: Fill) => {
    clawd(f)
    stamp(f, 24, 3, ['..o..', 'o.o.o', '.ooo.', 'o.o.o', '..o..'], { o: '#F0A07E' }, 'wave')
  },
  // General-purpose: carries a red toolbox that bounces.
  'general-purpose': (f: Fill) => {
    clawd(f)
    stamp(f, 22, 17, ['..kkk..', '..k.k..', 'rrrrrrr', 'rryyyrr', 'rrrrrrr'], { k: '#3A3A3C', r: '#C0392B', y: '#F5C542' }, 'hop')
  },
  // Plan: holds up a checklist; the tick blinks.
  Plan: (f: Fill) => {
    clawd(f, -4)
    f(23, 2, 6, 8, '#9A6A3A'); f(24, 3, 4, 6, '#F8F6F1')
    f(25, 4, 3, 1, '#8E929A'); f(25, 6, 3, 1, '#8E929A')
    f(24, 4, 1, 1, '#2E9D5B', 'chk'); f(24, 6, 1, 1, '#2E9D5B', 'chk')
  },
  // Web fetch: a spinning globe.
  'web-fetch': (f: Fill) => {
    clawd(f, -4)
    stamp(f, 22, 2, ['.bbbb.', 'bggbbb', 'bbggbb', 'bbbggb', 'bggbbb', '.bbbb.'], { b: '#378ADD', g: '#2E9D5B' }, 'reel')
  },
  // Claude Code guide: an open book that hops.
  'claude-code-guide': (f: Fill) => {
    clawd(f, -4)
    stamp(f, 21, 5, ['wwwkwww', 'w.wkw.w', 'wwwkwww', 'w.wkw.w', 'wwwkwww'], { w: '#F8F6F1', k: '#8A5A2E', '.': '#B8BCC4' }, 'hop')
  },
  // Statusline setup: a little meter whose bars move.
  'statusline-setup': (f: Fill) => {
    clawd(f)
    f(1, 6, 1, 3, '#2E9D5B', 'bars'); f(3, 4, 1, 5, '#E8B923', 'bars'); f(5, 2, 1, 7, '#D63B2F', 'bars'); f(0, 9, 7, 1, '#5A5A58')
  },
  // Explore (savvy-progress draws it as `explore`): Clawd raising a magnifying
  // glass that sweeps from side to side; the lens glints.
  explore: (f: Fill) => {
    clawd(f, -4, 'mag')
    stamp(f, 21, 1, ['.kkkk.', 'k....k', 'k....k', 'k....k', 'k....k', '.kkkk.'], { k: '#3A3A3C' }, 'mag')
    f(22, 2, 4, 4, 'rgba(169,214,245,.75)', 'mag')
    f(25, 7, 2, 1, '#7A4A26', 'mag'); f(26, 8, 2, 2, '#7A4A26', 'mag')
    f(22, 2, 1, 1, '#FFFFFF', 'wave')
  },
  // Fork: a branch mark pulses beside it.
  fork: (f: Fill) => {
    clawd(f)
    stamp(f, 24, 2, ['k...k', 'k...k', '.k.k.', '..k..', '..k..', '..k..'], { k: '#5A5A58' }, 'wave')
  },
})

const STUDIO_CSS = `<style>
.run .hop{animation:sc-hop .5s steps(1) infinite}@keyframes sc-hop{50%{transform:translateY(-2px)}}
.run .stamp{animation:sc-stamp .5s steps(1) infinite}@keyframes sc-stamp{50%{transform:translateY(3px)}}
.run .clap{transform-origin:0 100%;animation:sc-clap .5s steps(1) infinite}@keyframes sc-clap{50%{transform:rotate(-25deg)}}
.run .pen{animation:sc-scrib .5s steps(1) infinite}@keyframes sc-scrib{50%{transform:translate(-2px,1px)}}
.run .brush{transform-origin:50% 100%;animation:sc-swing .5s ease-in-out infinite}@keyframes sc-swing{50%{transform:rotate(25deg)}}
.run .scr,.run .wave,.run .chk{animation:sc-blink .5s steps(1) infinite}.run .wav2{animation:sc-blink .5s steps(1) infinite -.25s}
@keyframes sc-blink{50%{opacity:.2}}
.run .reel{transform-origin:50% 50%;animation:sc-spin 1s linear infinite}@keyframes sc-spin{to{transform:rotate(360deg)}}
.run .bars{transform-origin:50% 100%;animation:sc-grow 1s ease-in-out infinite}@keyframes sc-grow{50%{transform:scaleY(.5)}}
.run .mag{animation:sc-sweep 1s ease-in-out infinite}@keyframes sc-sweep{0%,100%{transform:translate(0,0)}25%{transform:translate(-3px,1px)}75%{transform:translate(2px,1px)}}
@media (prefers-reduced-motion: reduce){.run g{animation:none!important}}
</style>`

// A name an agent can have, such as "constructor", is not one of a table's own keys.
const own = <T,>(table: Record<string, T>, key: string): T | undefined => (Object.hasOwn(table, key) ? table[key] : undefined)

// Same grouping as savvy-progress: body and props in `bd`, legs outside it.
const draw = (costume: string): string => {
  const groups = new Map<string, string[]>([['bd', []]])
  const f: Fill = (x, y, w, h, c, cls = 'bd') => {
    if (!groups.has(cls)) groups.set(cls, [])
    groups.get(cls)?.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`)
  }
  const studio = own(STUDIO, costume)
  if (studio) studio(f)
  else (own(ROLES, costume) ?? ROLES.other)!(f, own(TIER_COLOR, costume) ?? '#888780')
  const group = (cls: string) => `<g class="${cls}">${(groups.get(cls) ?? []).join('')}</g>`
  const props = [...groups.keys()].filter(k => k !== 'bd' && k !== 'la' && k !== 'lb')
  return `<g class="bd">${(groups.get('bd') ?? []).join('')}${props.map(group).join('')}</g>${group('la')}${group('lb')}`
}

// One crab, whatever white space is between its parts; it never runs on into the next one.
const CRAB = /<g class="c-([a-z]+)( run)?">(?:(?!<g class="c-)[\s\S])*?<g class="la">(?:(?!<g )[\s\S])*?<\/g>\s*<g class="lb">(?:(?!<g )[\s\S])*?<\/g>\s*<\/g>/g

// "studio-director", or "plugin:studio-director" for a plugin's agent.
const studioName = (type: string): string | null => {
  const name = type.split(':').pop()?.trim() ?? ''
  return own(STUDIO, name) ? name : null
}

// An expanded agent row names a non-savvy agent in its first coloured tspan.
const studioOf = (svg: string): string | null => {
  const m = svg.match(/<tspan fill="[^"]*">([^<]+)<\/tspan>/)
  return m?.[1] ? studioName(m[1]) : null
}

// `queue` names the crabs of an SVG that carries no agent name (the compact
// strip, the band), in the order savvy-progress draws them.
const swapSvg = (svg: string, queue: (string | null)[]): string => {
  const named = svg.includes('<tspan') ? studioOf(svg) : null
  const useQueue = !svg.includes('<tspan')
  let i = 0
  let isStudio = false
  const out = svg.replace(CRAB, (_m, costume: string, run: string | undefined) => {
    const fromQueue = useQueue ? queue[i] ?? null : null
    i++
    const studio = named ?? fromQueue
    const role = studio && costume === 'other' ? studio : costume
    if (own(STUDIO, role)) isStudio = true
    return `<g class="c-${role}${run ?? ''}">${draw(role)}</g>`
  })
  return isStudio ? out.replace(/(<svg[^>]*>)/, `$1${STUDIO_CSS}`) : out
}

// Walks the tree savvy-progress drew and rewrites every SVG `source` holding a crab.
const swap = (v: unknown, queue: (string | null)[], key?: string | symbol): unknown => {
  if (typeof v === 'string') return key === 'source' && v.includes('class="c-') ? swapSvg(v, queue) : v
  if (Array.isArray(v)) return v.map(x => swap(x, queue))
  if (v && typeof v === 'object') {
    const out = Object.create(Object.getPrototypeOf(v)) as Record<string | symbol, unknown>
    for (const k of Reflect.ownKeys(v)) out[k] = swap((v as Record<string | symbol, unknown>)[k], queue, k)
    return out
  }
  return v
}

// savvy-progress's own list of the session's subagents (any plugin may read it).
type Run = { type: string; status: string }
const AGENTS = { plugin: 'savvy-progress', key: 'agents' } as const
const runsOf = async ($: any): Promise<Run[]> => {
  try {
    const { value } = await $.state.get(AGENTS)
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

// The compact strip: running agents first, then the rest, as savvy-progress orders it.
const compactQueue = (list: Run[]): (string | null)[] =>
  [...list.filter(a => a.status === 'running'), ...list.filter(a => a.status !== 'running')].map(a => studioName(a.type))

// The band's one crab: the newest running studio agent, else the newest studio agent.
const bandQueue = (list: Run[]): (string | null)[] => {
  const pick = [...list].reverse().find(a => a.status === 'running' && studioName(a.type)) ?? [...list].reverse().find(a => studioName(a.type))
  return [pick ? studioName(pick.type) : null]
}

export const register: Register = on => {
  on('ui.render', { component: 'Pane', requestId: 'savvy-agents', plugin: '*' } as any, async ($: any, e: any, next: any) => {
    const tree = await next(e)
    return swap(tree, compactQueue(await runsOf($))) as any
  })
  on('ui.render', { component: 'AbovePrompt', plugin: '*' } as any, async ($: any, e: any, next: any) => {
    if (e.plugin && e.plugin !== 'savvy-progress') return next(e)
    const tree = await next(e)
    return swap(tree, bandQueue(await runsOf($))) as any
  })
}
