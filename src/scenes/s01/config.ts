import { S01_BEATS } from '../choreography';

export const S01_CONFIG = {
  id: 's01',
  code: 'S01',
  title: 'Opening parcel',
  chapter: 'Intro' as const,
  lengthVh: 260,
  beats: S01_BEATS,
  tierVariants: {
    full: '3D hero parcel with RoomEnvironment reflections, dust motes, barcode scan line, corridor route, and flap handover.',
    lite: '3D hero parcel centered, no dust motes or shadow maps, 0.6x scroll length on mobile.',
    static: 'SVG editorial parcel poster with all three opening headlines stacked in document flow.',
  },
} as const;
