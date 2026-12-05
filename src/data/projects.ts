export type PlateType = 'headline' | 'field' | 'scroll-window' | 'diagram' | 'index'

export type PlateSurface = 'bone' | 'ultramarine' | 'ink' | 'bone-deep'

export interface PlateCallout {
  readonly index: string
  readonly label: string
}

export interface PlateIndexRow {
  readonly key: string
  readonly value: string
}

export interface PlateLink {
  readonly label: string
  readonly href: string
}

export interface PlateFigure {
  readonly caption: string
}

export interface Plate {
  readonly id: string
  readonly number: string
  readonly title: string
  readonly year: string
  readonly category: string
  readonly caption: string
  readonly type: PlateType
  readonly surface: PlateSurface
  readonly summary: string
  readonly callouts?: readonly PlateCallout[]
  readonly indexRows?: readonly PlateIndexRow[]
  readonly role?: string
  readonly stack?: readonly string[]
  readonly status?: string
  readonly links?: readonly PlateLink[]
  readonly problem?: string
  readonly approach?: string
  readonly result?: string
  readonly figures?: readonly PlateFigure[]
}

export const PLATES = [
  {
    id: 'plate-01',
    number: 'Plate 01',
    title: '[PROJECT TITLE 01]',
    year: '[YEAR]',
    category: '[CATEGORY]',
    caption: 'Fig. 02 — [CAPTION: one-line architectural note]',
    type: 'headline',
    surface: 'bone',
    summary: '[COPY: Short two-line summary of the first specimen plate.]',
    role: '[ROLE]',
    stack: ['[STACK 01]', '[STACK 02]', '[STACK 03]'],
    status: '[STATUS]',
    links: [{ label: '[LINK 01]', href: '#plates' }],
    problem: '[COPY: problem statement for Plate 01.]',
    approach: '[COPY: architectural approach and key design trade-offs for Plate 01.]',
    result: '[COPY: measured outcome and structural takeaway for Plate 01.]',
    figures: [
      { caption: 'Fig. 1 — [COPY: primary plate overview figure]' },
      { caption: 'Fig. 2 — [COPY: detail state comparison]' },
    ],
  },
  {
    id: 'plate-02',
    number: 'Plate 02',
    title: '[PROJECT TITLE 02]',
    year: '[YEAR]',
    category: '[CATEGORY]',
    caption: 'Fig. 03 — [CAPTION: one-line field composition note]',
    type: 'field',
    surface: 'ultramarine',
    summary: '[COPY: Short summary set on the single Ultramarine plate.]',
    role: '[ROLE]',
    stack: ['[STACK 01]', '[STACK 02]'],
    status: '[STATUS]',
    links: [{ label: '[LINK 01]', href: '#plates' }],
    problem: '[COPY: problem statement for Plate 02.]',
    approach: '[COPY: design and engineering approach for Plate 02.]',
    result: '[COPY: outcome statement for Plate 02.]',
    figures: [
      { caption: 'Fig. 1 — [COPY: ultramarine field composition study]' },
      { caption: 'Fig. 2 — [COPY: layout rhythm note]' },
    ],
  },
  {
    id: 'plate-03',
    number: 'Plate 03',
    title: '[PROJECT TITLE 03]',
    year: '[YEAR]',
    category: '[CATEGORY]',
    caption: 'Fig. 04 — [CAPTION: scrollable capture viewport]',
    type: 'scroll-window',
    surface: 'ink',
    summary: '[COPY: Short note accompanying the scrollable viewport frame.]',
    role: '[ROLE]',
    stack: ['[STACK 01]', '[STACK 02]', '[STACK 03]'],
    status: '[STATUS]',
    links: [{ label: '[LINK 01]', href: '#plates' }],
    problem: '[COPY: problem statement for Plate 03.]',
    approach: '[COPY: scrollable viewport and interaction approach for Plate 03.]',
    result: '[COPY: outcome statement for Plate 03.]',
    figures: [
      { caption: 'Fig. 1 — [COPY: full-height interface scroll study]' },
      { caption: 'Fig. 2 — [COPY: keyboard and scroll-boundary detail]' },
    ],
  },
  {
    id: 'plate-04',
    number: 'Plate 04',
    title: '[PROJECT TITLE 04]',
    year: '[YEAR]',
    category: '[CATEGORY]',
    caption: 'Fig. 05 — [CAPTION: numbered structural callouts]',
    type: 'diagram',
    surface: 'bone-deep',
    summary: '[COPY: Short note describing the numbered structural parts.]',
    callouts: [
      { index: '01', label: '[CALLOUT 01: Primary interface layer]' },
      { index: '02', label: '[CALLOUT 02: State & transition boundary]' },
      { index: '03', label: '[CALLOUT 03: Output & verification path]' },
    ],
    role: '[ROLE]',
    stack: ['[STACK 01]', '[STACK 02]'],
    status: '[STATUS]',
    links: [{ label: '[LINK 01]', href: '#plates' }],
    problem: '[COPY: problem statement for Plate 04.]',
    approach: '[COPY: structural callout breakdown and system boundaries for Plate 04.]',
    result: '[COPY: outcome statement for Plate 04.]',
    figures: [
      { caption: 'Fig. 1 — [COPY: numbered architecture diagram]' },
      { caption: 'Fig. 2 — [COPY: transition boundary verification]' },
    ],
  },
  {
    id: 'plate-05',
    number: 'Plate 05',
    title: '[PROJECT TITLE 05]',
    year: '[YEAR]',
    category: '[CATEGORY]',
    caption: 'Fig. 06 — [CAPTION: typographic index specification]',
    type: 'index',
    surface: 'bone',
    summary: '[COPY: Short note on the indexed specimen entry.]',
    indexRows: [
      { key: 'Scope', value: '[SCOPE PLACEHOLDER]' },
      { key: 'Focus', value: '[FOCUS PLACEHOLDER]' },
      { key: 'Medium', value: '[MEDIUM PLACEHOLDER]' },
      { key: 'Status', value: '[STATUS PLACEHOLDER]' },
    ],
    role: '[ROLE]',
    stack: ['[STACK 01]', '[STACK 02]'],
    status: '[STATUS]',
    links: [{ label: '[LINK 01]', href: '#plates' }],
    problem: '[COPY: problem statement for Plate 05.]',
    approach: '[COPY: typographic index approach for Plate 05.]',
    result: '[COPY: outcome statement for Plate 05.]',
    figures: [
      { caption: 'Fig. 1 — [COPY: index table specimen]' },
      { caption: 'Fig. 2 — [COPY: responsive breakdown]' },
    ],
  },
] as const satisfies readonly Plate[]

export type PlateId = (typeof PLATES)[number]['id']
