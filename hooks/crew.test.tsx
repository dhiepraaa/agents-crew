import { expect, test } from 'claude-code/testing'

const crab = (run: boolean) =>
  `<g transform="translate(0,0) scale(1.1)"><g class="c-other${run ? ' run' : ''}"><g class="bd"><rect x="7" y="10" width="16" height="12" fill="#D97757"/></g><g class="la"><rect x="7" y="22" width="2" height="4" fill="#D97757"/></g><g class="lb"><rect x="11" y="22" width="2" height="4" fill="#D97757"/></g></g></g>`

const row = (name: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="66">${crab(true)}<text><tspan fill="#888780">${name}</tspan><tspan class="s">  Opus</tspan></text></svg>`
const compact = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="32">${crab(true)}${crab(false)}${crab(false)}<text>≈$0.10</text></svg>`

const PANE = {
  plugin: 'savvy-progress',
  component: 'Pane',
  requestId: 'savvy-agents',
  surface: 'desktop',
  props: { title: 'Agents', isFocused: false, bodyColumns: 60, placement: 'dock', scroll: { offset: 0, bodyRows: 20 }, view: {} },
} as const

const AGENTS = [
  { type: 'qc-reviewer', status: 'done' },
  { type: 'animator', status: 'running' },
  { type: 'general-purpose', status: 'done' },
]

const sources = async (ui: any): Promise<string[]> => {
  const all = await ui.findAll({ type: 'Svg' })
  return all.map((n: any) => String(n.props?.source ?? ''))
}

test('expanded row: animator gets its costume and animation CSS', async ($, on) => {
  on('state.get', () => ({ value: { value: AGENTS, version: 1 } }))
  on('ui.render', ($, e) => {
    const { Svg, Box } = $.ui.resolve(e) as any
    return <Box><Svg source={row('animator')} alt="a" width={300} height={66} /></Box>
  })
  const ui = await $.ui.mount(PANE as any)
  const [src] = await sources(ui)
  expect(src).toContain('c-animator run')
  expect(src).toContain('.run .scr')
  await ui.unmount()
})

test('compact strip: icons follow the agent list, running first', async ($, on) => {
  on('state.get', () => ({ value: { value: AGENTS, version: 1 } }))
  on('ui.render', ($, e) => {
    const { Svg, Box } = $.ui.resolve(e) as any
    return <Box><Svg source={compact} alt="c" width={300} height={32} /></Box>
  })
  const ui = await $.ui.mount(PANE as any)
  const [src] = await sources(ui)
  expect(src).toContain('c-animator run')
  expect(src).toContain('c-qc-reviewer"')
  expect(src).toContain('c-general-purpose"')
  await ui.unmount()
})

test('band: a row of another plugin is left as drawn', async ($, on) => {
  on('state.get', () => ({ value: { value: AGENTS, version: 1 } }))
  on('ui.render', ($, e) => {
    const { Svg, Box } = $.ui.resolve(e) as any
    return <Box><Svg source={`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="40"><text>Flow</text>${crab(true)}</svg>`} alt="b" width={300} height={40} /></Box>
  })
  const ui = await $.ui.mount({ plugin: 'savvy-progress', component: 'AbovePrompt', requestId: 'band', surface: 'desktop', props: { bodyColumns: 60, hasSurvey: false } } as any)
  const [src] = await sources(ui)
  expect(src).toContain('c-other run')
  await ui.unmount()
})

test('Explore: the crab holds a sweeping magnifying glass', async ($, on) => {
  on('state.get', () => ({ value: { value: [{ type: 'Explore', status: 'running' }], version: 1 } }))
  const explore = crab(true).replace('c-other run', 'c-explore run')
  on('ui.render', ($, e) => {
    const { Svg, Box } = $.ui.resolve(e) as any
    return <Box><Svg source={`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="66">${explore}<text><tspan fill="#5F5E5A">Explore</tspan></text></svg>`} alt="e" width={300} height={66} /></Box>
  })
  const ui = await $.ui.mount(PANE as any)
  const [src] = await sources(ui)
  expect(src).toContain('c-explore run')
  expect(src).toContain('class="mag"')
  expect(src).toContain('sc-sweep')
  expect(src).toContain('#D97757')
  await ui.unmount()
})

test('game team: every agent gets its own costume', async ($, on) => {
  const names = ['game-producer', 'game-designer', 'game-programmer', 'game-artist', 'game-audio', 'game-qa']
  on('state.get', () => ({ value: { value: [], version: 1 } }))
  on('ui.render', ($, e) => {
    const { Svg, Box } = $.ui.resolve(e) as any
    return <Box>{names.map(n => <Svg source={row(n)} alt={n} width={300} height={66} />)}</Box>
  })
  const ui = await $.ui.mount(PANE as any)
  const all = await sources(ui)
  names.forEach((n, i) => expect(all[i]).toContain(`c-${n} run`))
  await ui.unmount()
})

test('an agent named like a built-in object property keeps the plain worker', async ($, on) => {
  const names = ['constructor', 'toString', '__proto__']
  on('state.get', () => ({ value: { value: names.map(type => ({ type, status: 'running' })), version: 1 } }))
  on('ui.render', ($, e) => {
    const { Svg, Box } = $.ui.resolve(e) as any
    return <Box>{names.map(n => <Svg source={row(n)} alt={n} width={300} height={66} />)}<Svg source={compact} alt="c" width={300} height={32} /></Box>
  })
  const ui = await $.ui.mount(PANE as any)
  for (const src of await sources(ui)) {
    expect(src).toContain('c-other run')
    expect(src).toContain('#F26B1D') // the worker's vest: the crab was redrawn
  }
  await ui.unmount()
})

test('white space between the parts of a crab never merges it with the next one', async ($, on) => {
  on('state.get', () => ({ value: { value: AGENTS, version: 1 } }))
  const spaced = crab(true).replace('</g><g class="lb">', '</g>\n <g class="lb">').replace('</g></g></g>', '</g>\n</g></g>')
  on('ui.render', ($, e) => {
    const { Svg, Box } = $.ui.resolve(e) as any
    return <Box><Svg source={`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="32">${spaced}${crab(false)}${crab(false)}</svg>`} alt="c" width={300} height={32} /></Box>
  })
  const ui = await $.ui.mount(PANE as any)
  const [src] = await sources(ui)
  expect(src!.match(/class="c-[\w-]+/g)).toEqual(['class="c-animator', 'class="c-qc-reviewer', 'class="c-general-purpose'])
  await ui.unmount()
})
