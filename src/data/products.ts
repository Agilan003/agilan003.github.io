export type BrandName =
  | 'inomed'
  | 'Mitaka'
  | 'ClaroNav'
  | 'Medex'
  | 'Nexstim'
  | 'Sonic Med';

export interface ProductLine {
  id: string;
  name: string;
  brand: BrandName;
  description: string;
  cardId: string;
  brochureId: string;
}

export const brands: BrandName[] = [
  'inomed',
  'Mitaka',
  'ClaroNav',
  'Medex',
  'Nexstim',
  'Sonic Med',
];

export const products: ProductLine[] = [
  {
    id: 'isis-iom',
    name: 'ISIS IOM family',
    brand: 'inomed',
    description: 'Nerve monitoring during surgery',
    cardId: 'isis-iom',
    brochureId: 'isis-iom',
  },
  {
    id: 'c2-xplore',
    name: 'C2 Xplore',
    brand: 'inomed',
    description: 'Nerve monitoring',
    cardId: 'c2-xplore',
    brochureId: 'c2-xplore',
  },
  {
    id: 'isis-xpress',
    name: 'ISIS Xpress',
    brand: 'inomed',
    description: 'Nerve monitoring during surgery',
    cardId: 'isis-xpress',
    brochureId: 'isis-xpress',
  },
  {
    id: 'stereotactic',
    name: 'Stereotactic systems (SUSy, ZD)',
    brand: 'inomed',
    description: 'Frames for precise brain targeting',
    cardId: 'stereotactic',
    brochureId: 'stereotactic',
  },
  {
    id: 'lg-family',
    name: 'LG family',
    brand: 'inomed',
    description: 'Radiofrequency lesion generators',
    cardId: 'lg-family',
    brochureId: 'lg-family',
  },
  {
    id: 'lg2-seeg',
    name: 'LG2 sEEG',
    brand: 'inomed',
    description: 'Radiofrequency lesion generator',
    cardId: 'lg2-seeg',
    brochureId: 'lg2-seeg',
  },
  {
    id: 'c3-cryo',
    name: 'C3 CryoSystem',
    brand: 'inomed',
    description: 'Cold therapy for pain treatment',
    cardId: 'c3-cryo',
    brochureId: 'c3-cryo',
  },
  {
    id: 'hawksight',
    name: 'HawkSight',
    brand: 'Mitaka',
    description: '4K 3D video microscope',
    cardId: 'hawksight',
    brochureId: 'hawksight',
  },
  {
    id: 'mm90',
    name: 'MM90',
    brand: 'Mitaka',
    description: 'Surgical microscope',
    cardId: 'mm90',
    brochureId: 'mm90-mm80',
  },
  {
    id: 'mm80',
    name: 'MM80',
    brand: 'Mitaka',
    description: 'Surgical microscope',
    cardId: 'mm80',
    brochureId: 'mm90-mm80',
  },
  {
    id: 'mm51',
    name: 'MM51',
    brand: 'Mitaka',
    description: 'Surgical microscope',
    cardId: 'mm51',
    brochureId: 'mm51',
  },
  {
    id: 'mm77',
    name: 'MM77',
    brand: 'Mitaka',
    description: 'Surgical microscope',
    cardId: 'mm77',
    brochureId: 'mm77',
  },
  {
    id: 'navient',
    name: 'Navient',
    brand: 'ClaroNav',
    description: 'Surgical navigation',
    cardId: 'navient',
    brochureId: 'navient',
  },
  {
    id: 'laserpro-980',
    name: 'LaserPro 980',
    brand: 'Medex',
    description: 'Diode laser',
    cardId: 'laserpro-980',
    brochureId: 'laserpro-980',
  },
  {
    id: 'nexstim-nbs',
    name: 'NBS System',
    brand: 'Nexstim',
    description: 'Navigated brain stimulation (TMS)',
    cardId: 'nexstim-nbs',
    brochureId: 'nexstim-nbs',
  },
  {
    id: 'sonicmed',
    name: 'Ultrasonic aspirator',
    brand: 'Sonic Med',
    description: 'Ultrasonic surgical system',
    cardId: 'sonicmed',
    brochureId: 'sonicmed',
  },
];
