export enum Section {
  INTRO = 'INTRO',
  WORK = 'WORK',
  ABOUT = 'ABOUT',
  SUPPORT = 'SUPPORT',
}

export enum WorkSubsection {
  PAINT = 'PAINT',
  PENCILS = 'PENCILS',
  STREET = 'STREET',
  DIGITAL = 'DIGITAL',
  PROJECTS = 'PROJECTS',
  SOURCE = 'SOURCE',
}

export enum AboutSubsection {
  FORM = 'FORM',
  PROCESS = 'PROCESS',
  RUNDOWN = 'RUNDOWN',
  CONTACT = 'CONTACT',
}

export enum SupportSubsection {
  STORE = 'STORE',
  PORTAL = 'PORTAL',
  COMMISSIONS = 'COMMISSIONS',
}

export type Subsection = WorkSubsection | AboutSubsection | SupportSubsection | null;
