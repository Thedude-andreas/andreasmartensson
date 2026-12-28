import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { categories, preview, projectCount } from '../src/projects.ts'

const projects = categories.flatMap(({ projects }) => projects)
const publicDir = new URL('../public/', import.meta.url)
const readPage = path => readFileSync(new URL(path, publicDir), 'utf8')

test('the catalogue has 18 distinct projects and includes every preview', () => {
  assert.equal(projectCount, 18)
  assert.equal(new Set(projects.map(project => project.name)).size, 18)
  for (const project of preview) assert.ok(projects.includes(project))
})

test('login and account-only cards expose only the approved public fields', () => {
  assert.deepEqual(projects.find(project => project.name === 'APDStudio'), {
    name: 'APDStudio',
    icon: 'cube',
    summary: 'Plan construction site layouts in 3D.',
    kind: 'login',
    href: 'https://apdstudio.se/',
  })
  const temp = projects.find(project => project.name === 'TempSense')
  assert.equal(temp.kind, 'restricted')
  assert.deepEqual(Object.keys(temp).sort(), ['icon', 'kind', 'name', 'summary'])
})

test('the home page and catalogue link to the same three construction tools', () => {
  const construction = categories.find(category => category.title === 'Construction').projects
  assert.deepEqual(construction.map(project => [project.name, project.href ?? project.link?.href]), [
    ['APDStudio', 'https://apdstudio.se/'],
    ['WBS Studio', 'https://wbs.andreasmartensson.com/'],
    ['Tidlapp', 'https://tidlapp.andreasmartensson.com/'],
  ])
  for (const project of construction) assert.ok(preview.includes(project))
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
    'https://tidlapp.andreasmartensson.com/',
    'https://torefors-bruk.caterpillar-80.chatgpt.site/',
    'https://vfrplan.se/',
    'https://wbs.andreasmartensson.com/',
  ])
  for (const url of destinations.filter(url => url.startsWith('/'))) {
    assert.ok(existsSync(new URL('../public' + url + 'index.html', import.meta.url)), url)
  }
})

test('only the six unlinked projects have no destination and VFRplan retains sign-in', () => {
  const unlinked = projects.filter(project => !project.link && !project.href)
  assert.deepEqual(unlinked.map(project => project.name).sort(), [
    'AirVenture Map Lab', 'FADEC', 'LBFK Invoicer', 'METAR Display',
    'OSH26', 'TempSense',
  ])
  assert.equal(projects.find(project => project.name === 'VFRplan').link.label, 'Sign in')
})

test('retired Android packages and installation instructions stay out of public pages', () => {
  for (const app of ['SlopeTrace', 'AMCDM']) {
    const files = readdirSync(new URL(app + '/', publicDir), { recursive: true })
    assert.deepEqual(files.filter(name => /\.(?:apk|aab|zip)$|INSTALL\.txt$/i.test(name)), [])
    for (const file of files.filter(name => name.endsWith('.html'))) {
      assert.doesNotMatch(readPage(app + '/' + file), /<a\b[^>]*(?:\sdownload\b|href="[^"]*\.(?:apk|zip|aab)\b)/i)
    }
  }
  const slope = readPage('SlopeTrace/index.html')
  assert.match(slope, /id="download"[\s\S]*<button\b[^>]*\bdisabled\b[^>]*>Download unavailable<\/button>[\s\S]*>Inactive</)
})

test('AMC offers group membership, Play opt-in and installation in that order without requiring JavaScript', () => {
  const page = readPage('AMCDM/index.html')
  const section = page.split('id="testing"')[1].split('</section>')[0]
  const links = [...section.matchAll(/href="([^"]+)"/g)]
  assert.deepEqual([...section.matchAll(/<a id="([^"]+)"/g)].map(match => match[1]), ['group', 'opt-in', 'install'])
  assert.equal(links.length, 3)
  const chooser = new URL(links[0][1].replaceAll('&amp;', '&'))
  assert.equal(chooser.origin + chooser.pathname, 'https://accounts.google.com/AccountChooser')
  assert.equal(chooser.searchParams.get('continue'), 'https://groups.google.com/g/amc-download-manager-testers/about')
  assert.equal(links[1][1], 'https://play.google.com/apps/testing/se.andreasmartensson.downloadmanager')
  assert.equal(links[2][1], 'https://play.google.com/store/apps/details?id=se.andreasmartensson.downloadmanager')
  assert.equal(section.match(/target="_blank" rel="noopener noreferrer"/g)?.length, 3)
  assert.match(section, /Close that tab.*step 2/)
  assert.match(section, /Become a tester.*download it on Google Play.*step 3/)
  assert.match(section, /<b>Install<\/b>/)
  assert.doesNotMatch(section, /upcoming|isn.t open yet|when it opens/i)
  assert.match(section, /same Google account/)
  assert.match(section, /14 days start when you opt in on Google Play/)
  assert.doesNotMatch(section, /mailto:|request an invite|<form/i)
  assert.match(page, /mailto:andreas@andreasmartensson.com[^"]*">Send beta feedback/)
})
