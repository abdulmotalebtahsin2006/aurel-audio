export type AurelFeature = {
  id: string
  number: string
  title: string
  label: string
  description: string
  benefit: string
  position: [number, number, number]
  cameraPosition: [number, number, number]
}

export const aurelOneFeatures: AurelFeature[] = [
  {
    id: 'controls',
    number: '01',
    title: 'Intuitive earcup controls',
    label: 'Earcup',
    description: 'A proposed tactile control area for playback and everyday listening adjustments. Its exact control layout will be finalised with the product design.',
    benefit: 'Keep common listening actions close at hand without reaching for your phone.',
    position: [-1.18, -0.18, 0.43],
    cameraPosition: [-1.35, 0.05, 3.65],
  },
  {
    id: 'anc',
    number: '02',
    title: 'Adaptive noise control',
    label: 'Noise control',
    description: 'A demonstration concept for an active-noise-control system, designed to help listeners focus in busy environments.',
    benefit: 'A more focused listening space when the world around you gets busy.',
    position: [1.18, -0.12, 0.42],
    cameraPosition: [1.35, 0.05, 3.65],
  },
  {
    id: 'cushions',
    number: '03',
    title: 'Soft-touch ear cushions',
    label: 'Cushions',
    description: 'A replaceable, softly padded cushion concept with a shape designed to sit comfortably around the ear.',
    benefit: 'A considered fit for longer listening sessions.',
    position: [-1.28, -0.55, 0.1],
    cameraPosition: [-1.2, -0.55, 3.5],
  },
  {
    id: 'headband',
    number: '04',
    title: 'Balanced headband',
    label: 'Headband',
    description: 'A cushioned headband concept that distributes contact across the top of the head. Material and adjustment details remain to be designed.',
    benefit: 'A more balanced feel while wearing the headphones.',
    position: [0, 1.35, 0.08],
    cameraPosition: [0, 1.05, 3.9],
  },
  {
    id: 'charging',
    number: '05',
    title: 'Charging connection',
    label: 'Connection',
    description: 'A proposed charging-port location on the lower edge of the earcup. The connector type and charging specifications are not yet defined.',
    benefit: 'A clear, accessible place to connect the headphones for charging.',
    position: [1.48, -0.62, 0.05],
    cameraPosition: [1.4, -0.55, 3.45],
  },
]
