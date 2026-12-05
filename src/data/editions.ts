export interface EditionEntry {
  readonly id: string
  readonly editionLetter: string
  readonly typeTag: string
  readonly year: string
  readonly title: string
  readonly detail: string
}

export const EDITIONS: readonly EditionEntry[] = [
  {
    id: 'edition-a',
    editionLetter: 'A',
    typeTag: 'Education',
    year: '[YEAR]',
    title: 'Electronics & Telecommunication Engineering, TCET',
    detail: 'Third-year undergraduate study — [COPY: concise placeholder note].',
  },
  {
    id: 'edition-b',
    editionLetter: 'B',
    typeTag: '[TYPE]',
    year: '[YEAR 02]',
    title: '[EDITION TITLE 02]',
    detail: '[COPY: concise placeholder detail for the second edition row.]',
  },
  {
    id: 'edition-c',
    editionLetter: 'C',
    typeTag: '[TYPE]',
    year: '[YEAR 03]',
    title: '[EDITION TITLE 03]',
    detail: '[COPY: concise placeholder detail for the third edition row.]',
  },
  {
    id: 'edition-d',
    editionLetter: 'D',
    typeTag: '[TYPE]',
    year: '[YEAR 04]',
    title: '[EDITION TITLE 04]',
    detail: '[COPY: concise placeholder detail for the fourth edition row.]',
  },
] as const
