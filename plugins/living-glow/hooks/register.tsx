import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Warm clay and ember tones: a living glow by day, an ember in the dark by night.
const { theme, problems } = makeColors({
  label: 'Living glow',
  roles: { accent: '#c8643b', danger: '#b8392f', success: '#4f7d45', warning: '#b07a1a', pro: '#7a5aa0' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f1e8de',
        'surface-1': '#f6efe7',
        'surface-2': '#fbf7f2',
        'text-primary': '#2b2019',
        'text-secondary': '#55463b',
        'text-muted': '#6c5c4f',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1a1411',
        'surface-1': '#221a16',
        'surface-2': '#2a211c',
        'surface-3': '#302620',
        'text-primary': '#f3e9e0',
        'text-secondary': '#d3c4b7',
        'text-muted': '#b0a092',
      },
    },
  },
})

// The scene: a glowing core in the upper right that breathes, sends out slow
// ripples like a heartbeat, and lets motes of light drift upward.
const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
  .bg { fill: #f1e8de; }
  .haze { fill: #e9b48f; opacity: 0.35; }
  .core { fill: #d9774a; }
  .halo { fill: #e89a6c; }
  .ring { fill: none; stroke: #d9774a; stroke-width: 2; }
  .mote { fill: #d9774a; }
  .wave { fill: #e7a37b; opacity: 0.18; }
  @media (prefers-color-scheme: dark) {
    .bg { fill: #1a1411; }
    .haze { fill: #6b2f1a; opacity: 0.35; }
    .core { fill: #f08a55; }
    .halo { fill: #c4582e; }
    .ring { stroke: #f08a55; }
    .mote { fill: #ffb385; }
    .wave { fill: #8a3c20; opacity: 0.22; }
  }
  .breathe { transform-box: fill-box; transform-origin: center; animation: breathe 6s ease-in-out infinite; }
  .halo-b { transform-box: fill-box; transform-origin: center; animation: halo 6s ease-in-out infinite; }
  .ring { transform-box: fill-box; transform-origin: center; opacity: 0; animation: ripple 9s ease-out infinite; }
  .r2 { animation-delay: 3s; }
  .r3 { animation-delay: 6s; }
  .mote { opacity: 0.5; animation: drift 18s linear infinite; }
  .m2 { animation-duration: 23s; animation-delay: 4s; }
  .m3 { animation-duration: 27s; animation-delay: 9s; }
  .m4 { animation-duration: 21s; animation-delay: 13s; }
  .m5 { animation-duration: 25s; animation-delay: 2s; }
  .m6 { animation-duration: 30s; animation-delay: 16s; }
  .sway { transform-box: fill-box; transform-origin: center; animation: sway 40s ease-in-out infinite; }
  .sway2 { transform-box: fill-box; transform-origin: center; animation: sway 55s ease-in-out infinite reverse; }
  @keyframes breathe { 0%, 100% { transform: scale(1); opacity: 0.85; } 50% { transform: scale(1.12); opacity: 1; } }
  @keyframes halo { 0%, 100% { transform: scale(1); opacity: 0.25; } 50% { transform: scale(1.25); opacity: 0.45; } }
  @keyframes ripple { 0% { transform: scale(0.6); opacity: 0; } 10% { opacity: 0.35; } 100% { transform: scale(3.2); opacity: 0; } }
  @keyframes drift { 0% { transform: translate(0, 0); opacity: 0; } 15% { opacity: 0.55; } 85% { opacity: 0.4; } 100% { transform: translate(60px, -520px); opacity: 0; } }
  @keyframes sway { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(-40px, 20px) scale(1.06); } }
</style>
<defs>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
  <filter id="blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>
<rect class="bg" width="1600" height="1000"/>
<!-- warm haze in the corners -->
<g filter="url(#blur)">
  <ellipse class="haze sway" cx="1350" cy="180" rx="420" ry="300"/>
  <ellipse class="haze sway2" cx="160" cy="900" rx="380" ry="220"/>
</g>
<!-- slow waves near the foot -->
<path class="wave sway2" d="M0 860 C 300 800 520 920 820 870 S 1350 800 1600 860 V 1000 H 0 Z"/>
<path class="wave sway" d="M0 910 C 260 870 600 960 900 915 S 1400 870 1600 920 V 1000 H 0 Z"/>
<!-- the living core -->
<g transform="translate(1360 210)">
  <circle class="ring" r="80"/>
  <circle class="ring r2" r="80"/>
  <circle class="ring r3" r="80"/>
  <g filter="url(#blur)"><circle class="halo halo-b" r="150"/></g>
  <g filter="url(#blur-s)"><circle class="core breathe" r="58"/></g>
</g>
<!-- motes of light -->
<g filter="url(#blur-s)">
  <circle class="mote" cx="1250" cy="700" r="5"/>
  <circle class="mote m2" cx="1420" cy="760" r="4"/>
  <circle class="mote m3" cx="1100" cy="820" r="6"/>
  <circle class="mote m4" cx="1500" cy="640" r="3"/>
  <circle class="mote m5" cx="220" cy="900" r="4"/>
  <circle class="mote m6" cx="380" cy="960" r="5"/>
</g>
</svg>`

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'living-glow', glass: { blur: 20, opacity: 0.55 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'glow', description: 'Turn on the Living Glow theme and report whether it shows' })
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(`Living Glow not shown: ${set.reason}`)
    }

    return next(e)
  })

  on('command.run', { command: 'glow' }, async $ => {
    const set = await $.theme.set(LOOK)
    const text = set.isDrawn ? 'Living Glow is on: a client that draws themes is attached.' : `Living Glow is not showing: ${set.reason}`
    $.ui.toast(text)
    return { text }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A warm glowing core that slowly breathes and ripples, with drifting motes of light" isInteractive />
  })
}
