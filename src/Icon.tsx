const paths = {
  plane:
    'M22 3c-1-1-2-1-4 .5L13 8 4 6 2 8l8 4-5 5-3-.2-1 1L6 23l1-1-.3-3L12 14l4 8 2-2-2-9 5-5c1-1 1-2 1-3Z',
  app: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM10 18h4',
  drawing: 'M3 21V4h10v17ZM13 11h8v10h-8M6 8h4M6 12h4M6 16h4M17 15v2',
  cube: 'm12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5M12 12v10m-5-17 9 5v5',
  temp: 'M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Zm3-5v9M18 5h3m-3 4h2M4 5H2M5 9H3',
  game: 'M6 6Q3 6 2 14t5 4l2-2h6l2 2q6 4 5-4T18 6ZM6 11h4m-2-2v4m7-1h.1m3-2h.1',
  boat: 'M2 14 12 10l10 4-4 5H6Zm10-4V2l7 7h-7M3 22q3-2 6 0t6 0 6 0',
  route: 'M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2ZM9 3v15m6-12v15',
  chip: 'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  file: 'M5 2h9l5 5v15H5Zm8 0v6h6M9 12h6m-6 4h6',
  space: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM4 12C-6 24 11 17 18 11c7-6 5-9-2-6',
  lock: 'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14.5v2',
  mail: 'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 6 9-6',
  up: 'M12 21V3M5 10l7-7 7 7',
  external: 'M5 19 19 5M6 5h13v13',
  right: 'M3 12h17M13 5l7 7-7 7',
}

export type IconName = keyof typeof paths

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
