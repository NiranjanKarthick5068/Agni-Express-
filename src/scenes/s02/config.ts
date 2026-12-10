import { S02_BEATS } from '../choreography';

export const S02_CONFIG = {
  id: 's02',
  code: 'S02',
  title: 'Business introduction',
  chapter: 'Intro' as const,
  lengthVh: 100,
  beats: S02_BEATS,
  tierVariants: {
    full: 'Six 3D panels settled at radius 1.6 m tilted 12 deg around the open parcel, with Customers panel expanding into S03 on exit.',
    lite: 'Six interactive role cards rendered in a responsive grid.',
    static: 'Six role cards rendered in document flow with full demo metrics.',
  },
} as const;
