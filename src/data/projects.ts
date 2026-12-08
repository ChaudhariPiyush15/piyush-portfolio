export type PlateType = 'headline' | 'field' | 'scroll-window' | 'diagram' | 'index'

export type PlateSurface = 'bone' | 'ultramarine' | 'ink' | 'bone-deep'

export interface PlateCallout {
  readonly index: string
  readonly label: string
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
  readonly numeral: string
  readonly title: string
  readonly category: string
  readonly status?: string
  readonly caption: string
  readonly type: PlateType
  readonly surface: PlateSurface
  readonly stack?: readonly string[]
  readonly points: readonly string[]
  readonly callouts?: readonly PlateCallout[]
  readonly role?: string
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
    numeral: '01',
    title: 'Employee Management System',
    category: 'Web application',
    caption: 'A Java web application for managing employee data.',
    type: 'headline',
    surface: 'bone',
    stack: ['Java', 'JDBC', 'Servlets', 'JSP', 'MySQL', 'Apache Tomcat 9'],
    points: [
      'Servlet-based backend and JSP-based frontend.',
      'JDBC connectivity to a MySQL database (ems) for persistent storage.',
      'Configured and run on an Apache Tomcat 9 server.',
    ],
  },
  {
    id: 'plate-02',
    number: 'Plate 02',
    numeral: '02',
    title: 'Appointment Management System',
    category: 'Spring Boot application',
    caption: 'An appointment management application built with Spring Boot.',
    type: 'field',
    surface: 'ultramarine',
    stack: ['Java', 'Spring Boot'],
    points: ['An appointment management application built with Spring Boot.'],
  },
  {
    id: 'plate-03',
    number: 'Plate 03',
    numeral: '03',
    title: 'Personal Developer Portfolio',
    category: 'This website',
    status: 'In development',
    caption: 'A responsive, interactive portfolio built with custom components.',
    type: 'scroll-window',
    surface: 'ink',
    stack: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Lenis'],
    points: [
      'Custom React and TypeScript components for navigation, hero and interface elements.',
      'Interactive animation with GSAP.',
    ],
  },
  {
    id: 'plate-04',
    number: 'Plate 04',
    numeral: '04',
    title: 'Frontend Website Clones',
    category: 'Frontend practice',
    caption: 'Recreated interfaces of existing sites, as practice.',
    type: 'diagram',
    surface: 'bone-deep',
    stack: ['HTML', 'CSS', 'JavaScript'],
    callouts: [
      { index: '01', label: 'Sundown Studio (clone of)' },
      { index: '02', label: 'Rejouice (clone of)' },
      { index: '03', label: 'Sidcup Family Golf (clone of)' },
    ],
    points: [
      'Responsive layouts and interactive sections, focused on accurate UI recreation.',
      'Practised frontend animation techniques.',
    ],
  },
  {
    id: 'plate-05',
    number: 'Plate 05',
    numeral: '05',
    title: 'Also',
    category: 'Open source and practice',
    caption: 'Open source and practice.',
    type: 'index',
    surface: 'bone',
    points: [
      'Algo-Infinity-Verse: pull request #924 for Issue #887, Regex Automata Visualizer. Closed, not merged.',
      'Cisco Networking Academy: Cybersecurity course.',
      "Data structures and algorithms practice on LeetCode, GeeksforGeeks and CodeChef (Striver's A2Z sheet).",
    ],
  },
] as const satisfies readonly Plate[]

export type PlateId = (typeof PLATES)[number]['id']
