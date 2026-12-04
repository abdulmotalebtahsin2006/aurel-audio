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
    id: 'earcup-surface',
    number: '01',
    title: 'Earcup surface',
    label: 'Outer detail',
    description: 'Explore the outer earcup shape and finish. Each Aurel model uses a different visual treatment in this concept presentation.',
    benefit: 'The earcup is one of the defining visual elements of an over-ear headphone.',
    position: [-1.18, -0.18, 0.43],
    cameraPosition: [-1.35, 0.05, 3.65],
  },
  {
    id: 'earcup-edge',
    number: '02',
    title: 'Earcup edge',
    label: 'Form detail',
    description: 'A closer look at the rim and outer profile. Final materials and construction would be decided during product development.',
    benefit: 'Small changes to the profile help give each model its own character.',
    position: [1.18, -0.12, 0.42],
    cameraPosition: [1.35, 0.05, 3.65],
  },
  {
    id: 'cushion',
    number: '03',
    title: 'Cushion form',
    label: 'Contact point',
    description: 'This marker highlights the proposed cushion area. Cushion material, dimensions and fit are concept details, not tested product claims.',
    benefit: 'The cushion shape is an important part of the overall wearing experience.',
    position: [-1.28, -0.55, 0.1],
    cameraPosition: [-1.2, -0.55, 3.5],
  },
  {
    id: 'headband',
    number: '04',
    title: 'Headband structure',
    label: 'Upper frame',
    description: 'Explore the upper frame and its connection to the earcups. The visible geometry is a temporary 3D concept model.',
    benefit: 'The headband helps define the silhouette and overall structure.',
    position: [0, 1.35, 0.08],
    cameraPosition: [0, 1.05, 3.9],
  },
  {
    id: 'hinge',
    number: '05',
    title: 'Hinge and connection',
    label: 'Joint detail',
    description: 'A close-up of the connection between the headband and earcup. Final hinge movement and durability have not been specified.',
    benefit: 'This connection is central to how the headphone is assembled and adjusted.',
    position: [1.48, -0.62, 0.05],
    cameraPosition: [1.4, -0.55, 3.45],
  },
]
