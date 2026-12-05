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
  },
] as const satisfies readonly Plate[]

export type PlateId = (typeof PLATES)[number]['id']
