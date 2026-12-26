import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { categories, preview, projectCount } from '../src/projects.ts'

const projects = categories.flatMap(({ projects }) => projects)

test('the catalogue has 18 distinct projects and includes every preview', () => {
  assert.equal(projectCount, 18)
  assert.equal(new Set(projects.map(project => project.name)).size, 18)
  for (const project of preview) assert.ok(projects.includes(project))
})

test('login and account-only cards expose only the approved public fields', () => {
  assert.deepEqual(projects.find(project => project.name === 'APDStudio'), {
    name: 'APDStudio',
    icon: 'cube',
    summary: 'Planera byggarbetsplatsens utformning i 3D.',
    kind: 'login',
    href: 'https://apdstudio.se/',
  })
  const temp = projects.find(project => project.name === 'TempSense')
  assert.equal(temp.kind, 'restricted')
  assert.deepEqual(Object.keys(temp).sort(), ['icon', 'kind', 'name', 'summary'])
})

test('links lead only to reviewed destinations and local project pages exist', () => {
  const destinations = projects.flatMap(project => project.link?.href ?? project.href ?? [])
  assert.deepEqual(destinations.sort(), [
    '/99-natter-pa-kronan/',
    '/AMCDM/',
    '/SlopeTrace/',
    'https://andreasmartensson.com/bosse-hoppar/',
    'https://apdstudio.se/',
    'https://iss.andreasmartensson.com/',
    'https://sim.lbfk.com/',
    'https://sim.lbfk.com/axis/',
    'https://torefors-bruk.caterpillar-80.chatgpt.site/',
    'https://vfrplan.se/',
  ])
  for (const url of destinations.filter(url => url.startsWith('/'))) {
    assert.ok(existsSync(new URL('../public' + url + 'index.html', import.meta.url)), url)
  }
})
