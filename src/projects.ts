import type { IconName } from './Icon'

// Public copy only. Do not populate this list from repository metadata.
export type Destination = { label: string; href: string }

export type Project = {
  name: string
  summary: string
  icon: IconName
} & (
  | { kind: 'direct'; link: Destination }
  | { kind: 'login'; href: string }
  | { kind: 'restricted' }
  | { kind: 'description'; text: string; link?: Destination }
)

export const simulator = {
  name: 'LBFK Simulator',
  icon: 'plane',
  summary: 'Fly along the coast of Norrbotten in your browser.',
  kind: 'direct',
  link: { label: 'Launch', href: 'https://sim.lbfk.com/' },
} satisfies Project

export const slopeTrace = {
  name: 'SlopeTrace',
  icon: 'app',
  summary: 'A 3D ski tracker. Currently inactive.',
  kind: 'direct',
  link: { label: 'View project', href: '/SlopeTrace/' },
} satisfies Project

export const downloadManager = {
  name: 'AMC Download Manager',
  icon: 'app',
  summary: 'Open your latest download with one tap. Testers wanted.',
  kind: 'direct',
  link: { label: 'Become a tester', href: '/AMCDM/' },
} satisfies Project

const construction = [
  {
    name: 'APDStudio',
    icon: 'cube',
    summary: 'Plan construction site layouts in 3D.',
    kind: 'login',
    href: 'https://apdstudio.se/',
  },
  {
    name: 'WBS Studio',
    icon: 'drawing',
    summary: 'Link work packages to construction drawings.',
    kind: 'description',
    text: 'Break a project down into work packages, describe the scope of each one and attach the relevant drawings. Export the structure and descriptions as project documents.',
    link: { label: 'Open', href: 'https://wbs.andreasmartensson.com/' },
  },
  {
    name: 'Tidlapp',
    icon: 'file',
    summary: 'Manage digital delivery notes on construction projects.',
    kind: 'description',
    text: 'A prototype for importing delivery notes, reviewing deliveries and comparing actual costs with the original estimate.',
    link: { label: 'Open', href: 'https://tidlapp.andreasmartensson.com/' },
  },
] satisfies Project[]

const storgrundet = {
  name: 'Storgrundet',
  icon: 'boat',
  summary: 'Follow the horse-drawn railway at Törefors in 1875.',
  kind: 'description',
  text: 'Lead a horse pulling two ore wagons across the bridge to Storgrundet. Signal the crane operator at the quay, then watch from the barge as the crane lifts each wagon.',
  link: { label: 'Visit', href: 'https://torefors-bruk.caterpillar-80.chatgpt.site/' },
} satisfies Project

const tempSense = {
  name: 'TempSense',
  icon: 'temp',
  summary: 'Monitor temperature, humidity and air pressure.',
  kind: 'restricted',
} satisfies Project

export const preview = [...construction, storgrundet, tempSense]

export const categories: { title: string; projects: Project[] }[] = [
  {
    title: 'Aviation',
    projects: [
      simulator,
      {
        name: 'AXIS for iPad',
        icon: 'app',
        summary: 'Practice using flight instruments on an iPad.',
        kind: 'description',
        text: 'Switch between the instrument panel and the moving map, or use both side by side. Use the touchscreen or connect physical controls to build your own panel.',
        link: { label: 'Open', href: 'https://sim.lbfk.com/axis/' },
      },
      {
        name: 'VFRplan',
        icon: 'route',
        summary: 'Plan a flight in Sweden and print your navigation log.',
        kind: 'description',
        text: 'Plot waypoints on a map and bring radio frequencies, fuel estimates and weight and balance calculations together in a printable flight log.',
        link: { label: 'Sign in', href: 'https://vfrplan.se/' },
      },
      {
        name: 'OSH26',
        icon: 'plane',
        summary: 'A map and group planner for AirVenture 2026.',
        kind: 'description',
        text: 'Find exhibitors and events on a mobile map of the Oshkosh airshow grounds and coordinate plans with your group.',
      },
      {
        name: 'AirVenture Map Lab',
        icon: 'route',
        summary: 'Align a venue map with a street map.',
        kind: 'description',
        text: 'Pick matching landmarks on both maps. Adjust the opacity of the overlay to check how well the paths and buildings line up.',
      },
      {
        name: 'LBFK Invoicer',
        icon: 'file',
        summary: 'Create invoices and receipts for aviation fuel.',
        kind: 'description',
        text: 'A WordPress plugin that turns fuel sales records into PDF invoices and receipts.',
      },
    ],
  },
  { title: 'Construction', projects: construction },
  {
    title: 'Games',
    projects: [
      storgrundet,
      {
        name: 'Majken’s Arcade',
        icon: 'game',
        summary: 'A collection of mini-games starring Bosse.',
        kind: 'description',
        text: 'Jump over elephants, hunt for carrots in a maze or try to outsmart the goalie on the ice.',
        link: { label: 'Play', href: 'https://andreasmartensson.com/bosse-hoppar/' },
      },
      {
        name: '99 Nights in Kronan',
        icon: 'game',
        summary: 'Help a rabbit survive the nights in Kronan. In Swedish.',
        kind: 'description',
        text: 'Search the neighborhood for carrots while the sun is up. After dark, keep clear of the fox and the cat.',
        link: { label: 'Play', href: '/99-natter-pa-kronan/' },
      },
    ],
  },
  {
    title: 'Hardware and data',
    projects: [
      {
        name: 'ISS Live Dashboard',
        icon: 'space',
        summary: 'Track the International Space Station in real time.',
        kind: 'description',
        text: 'Follow the station’s orbit on a map and see how its onboard systems are running using public telemetry from NASA.',
        link: { label: 'Open', href: 'https://iss.andreasmartensson.com/' },
      },
      tempSense,
      {
        name: 'FADEC',
        icon: 'chip',
        summary: 'Control aircraft engine heaters based on temperature.',
        kind: 'description',
        text: 'A Raspberry Pi controller uses the outside temperature to decide how long to preheat an aircraft engine.',
      },
      {
        name: 'METAR Display',
        icon: 'chip',
        summary: 'Airport weather and forecasts on a small LED display.',
        kind: 'description',
        text: 'Choose an airport and the display alternates between its latest weather observation (METAR) and forecast (TAF).',
      },
    ],
  },
  { title: 'Android', projects: [slopeTrace, downloadManager] },
]

export const projectCount = categories.reduce((total, category) => total + category.projects.length, 0)
