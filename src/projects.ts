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
  name: 'LBFK-simulatorn',
  icon: 'plane',
  summary: 'Flyg längs Norrbottens kust i webbläsaren.',
  kind: 'direct',
  link: { label: 'Starta', href: 'https://sim.lbfk.com/' },
} satisfies Project

export const slopeTrace = {
  name: 'SlopeTrace',
  icon: 'app',
  summary: 'Spåra skidåk och se vägen nedför backen i 3D.',
  kind: 'direct',
  link: { label: 'Till appen', href: '/SlopeTrace/' },
} satisfies Project

export const downloadManager = {
  name: 'AMC Download Manager',
  icon: 'app',
  summary: 'Öppna din senaste nedladdning med ett tryck.',
  kind: 'direct',
  link: { label: 'Till appen', href: '/AMCDM/' },
} satisfies Project

const apdStudio = {
  name: 'APDStudio',
  icon: 'cube',
  summary: 'Planera byggarbetsplatsens utformning i 3D.',
  kind: 'login',
  href: 'https://apdstudio.se/',
} satisfies Project

const storgrundet = {
  name: 'Storgrundet',
  icon: 'boat',
  summary: 'Följ hästbanan vid Törefors bruk omkring 1875.',
  kind: 'description',
  text: 'Led en häst med två malmvagnar över bron till Storgrundet. Vid kajen ger du tecken till kranföraren och följer arbetet från pråmen.',
  link: { label: 'Besök Storgrundet', href: 'https://torefors-bruk.caterpillar-80.chatgpt.site/' },
} satisfies Project

const tempSense = {
  name: 'TempSense',
  icon: 'temp',
  summary: 'Följ temperatur, luftfuktighet och lufttryck.',
  kind: 'restricted',
} satisfies Project

export const preview = [apdStudio, storgrundet, tempSense]

export const categories: { title: string; projects: Project[] }[] = [
  {
    title: 'Flyg',
    projects: [
      simulator,
      {
        name: 'AXIS för iPad',
        icon: 'app',
        summary: 'Öva på flyginstrument med pekskärm eller fysiska reglage.',
        kind: 'description',
        text: 'Träna på instrument och kartvisning direkt på en iPad. För den som vill bygga en egen panel finns stöd för fysiska reglage.',
        link: { label: 'Öppna AXIS', href: 'https://sim.lbfk.com/axis/' },
      },
      {
        name: 'VFRplan',
        icon: 'route',
        summary: 'Planera flygrutter i Sverige och skriv ut färdplanen.',
        kind: 'description',
        text: 'Markera brytpunkter på kartan och samla radiouppgifter, bränsleberäkningar samt vikt och balans i en utskrivbar driftfärdplan.',
        link: { label: 'Öppna VFRplan', href: 'https://vfrplan.se/' },
      },
      {
        name: 'OSH26',
        icon: 'plane',
        summary: 'Karta och gemensam planering för AirVenture 2026.',
        kind: 'description',
        text: 'En mobilanpassad karta över flygevenemanget i Oshkosh. Utställare och programpunkter kopplas till platser på kartan.',
      },
      {
        name: 'AirVenture Map Lab',
        icon: 'route',
        summary: 'Passa in en evenemangskarta på en vanlig karta.',
        kind: 'description',
        text: 'Välj samma landmärken på båda kartorna och justera det genomskinliga kartlagret för att se hur väl de stämmer överens.',
      },
      {
        name: 'LBFK Invoicer',
        icon: 'file',
        summary: 'Skapa fakturor och kvitton för flygbränsle.',
        kind: 'description',
        text: 'Ett tillägg för WordPress som gör om underlag för bränsleförsäljning till fakturor och kvitton i PDF-format.',
      },
    ],
  },
  {
    title: 'Bygg',
    projects: [
      apdStudio,
      {
        name: 'WBS Studio',
        icon: 'drawing',
        summary: 'Dela upp projekt i arbetspaket och koppla dem till ritningar.',
        kind: 'description',
        text: 'Beskriv arbetets omfattning, samla tillhörande ritningar och exportera projektets struktur och beskrivningar till dokument.',
      },
      {
        name: 'Tidlapp',
        icon: 'file',
        summary: 'Hantera digitala följesedlar i byggprojekt.',
        kind: 'description',
        text: 'En prototyp för att läsa in följesedlar, granska leveranser och följa upp avvikelser mot kalkylen.',
      },
    ],
  },
  {
    title: 'Spel',
    projects: [
      storgrundet,
      {
        name: 'Majkens spelhåla',
        icon: 'game',
        summary: 'En samling små spel med Bosse i huvudrollen.',
        kind: 'description',
        text: 'Hoppa över elefanter, leta efter morötter i en labyrint eller försök överlista målvakten på hockeyrinken.',
        link: { label: 'Öppna spelhålan', href: 'https://andreasmartensson.com/bosse-hoppar/' },
      },
      {
        name: '99 nätter på Kronan',
        icon: 'game',
        summary: 'Hjälp en kanin att klara nätterna på Kronan.',
        kind: 'description',
        text: 'Leta efter morötter i kvarteret medan det är ljust. När mörkret faller gäller det att hålla sig undan räven och katten.',
        link: { label: 'Spela', href: '/99-natter-pa-kronan/' },
      },
    ],
  },
  {
    title: 'Teknik och data',
    projects: [
      {
        name: 'ISS Live Dashboard',
        icon: 'space',
        summary: 'Följ rymdstationens position och mätvärden.',
        kind: 'description',
        text: 'En karta och instrument som visar rymdstationens färd och hur systemen ombord arbetar, med offentliga data från NASA.',
        link: { label: 'Visa mätvärden', href: 'https://iss.andreasmartensson.com/' },
      },
      tempSense,
      {
        name: 'FADEC',
        icon: 'chip',
        summary: 'Temperaturstyrd motorvärmning för flygplan.',
        kind: 'description',
        text: 'Ett system som anpassar förvärmningstiden efter utomhustemperaturen. Styrningen bygger på en Raspberry Pi.',
      },
      {
        name: 'METAR Display',
        icon: 'chip',
        summary: 'Flygväder och prognoser på en liten LED-display.',
        kind: 'description',
        text: 'En uppkopplad ljusskylt som växlar mellan väderobservationer och prognoser för en vald flygplats.',
      },
    ],
  },
  { title: 'Android', projects: [slopeTrace, downloadManager] },
]

export const projectCount = categories.reduce((total, category) => total + category.projects.length, 0)
