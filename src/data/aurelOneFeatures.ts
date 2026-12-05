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

const makeFeatures = (items: Array<Omit<AurelFeature, 'number'>>): AurelFeature[] =>
  items.map((item, index) => ({ ...item, number: String(index + 1).padStart(2, '0') }))

const sharedPositions: Array<Pick<AurelFeature, 'position' | 'cameraPosition'>> = [
  { position: [-1.18, -0.18, 0.43], cameraPosition: [-1.35, 0.05, 3.65] },
  { position: [1.18, -0.12, 0.42], cameraPosition: [1.35, 0.05, 3.65] },
  { position: [-1.28, -0.55, 0.1], cameraPosition: [-1.2, -0.55, 3.5] },
  { position: [0, 1.35, 0.08], cameraPosition: [0, 1.05, 3.9] },
  { position: [1.48, -0.62, 0.05], cameraPosition: [1.4, -0.55, 3.45] },
]

const build = (items: Array<{ id: string; title: string; label: string; description: string; benefit: string }>) =>
  makeFeatures(items.map((item, index) => ({ ...item, ...sharedPositions[index] })))

export const productFeatures: AurelFeature[][] = [
  build([
    { id: 'one-earcup', title: 'Sculpted earcup', label: 'Outer finish', description: 'A clean circular earcup with a layered outer face. The smooth surface gives this everyday concept its restrained visual identity.', benefit: 'The earcup is the most recognisable part of the product silhouette.' },
    { id: 'one-metal-ring', title: 'Metallic accent ring', label: 'Finishing detail', description: 'A slim metallic ring frames the outer earcup and catches light as the headphone turns.', benefit: 'A carefully placed accent can make a simple form feel more considered.' },
    { id: 'one-cushion', title: 'Soft cushion form', label: 'Contact area', description: 'The dark cushion shape indicates the padded area around the ear. Material and comfort performance remain to be tested.', benefit: 'The cushion is a key design area for a comfortable over-ear fit.' },
    { id: 'one-headband', title: 'Curved headband', label: 'Upper frame', description: 'A continuous curved band creates the familiar over-ear silhouette, with a contrasting metallic finish.', benefit: 'The headband visually connects both earcups into one balanced form.' },
    { id: 'one-joint', title: 'Earcup connection', label: 'Structural detail', description: 'The side connector joins the earcup to the headband. Its final adjustment and hinge mechanism are still concept-stage decisions.', benefit: 'A clear connection point helps the design feel cohesive.' },
  ]),
  build([
    { id: 'studio-earcup', title: 'Studio earcup housing', label: 'Technical form', description: 'A more substantial housing gives this studio concept a focused, equipment-inspired character.', benefit: 'A distinct housing shape helps separate studio equipment from everyday designs.' },
    { id: 'studio-trim', title: 'Precision outer trim', label: 'Machined detail', description: 'The metallic edge creates a crisp boundary around the earcup face in this visual concept.', benefit: 'Fine trim details add structure without adding visual clutter.' },
    { id: 'studio-pad', title: 'Replaceable cushion concept', label: 'Service detail', description: 'The cushion is presented as a separate design element to suggest a serviceable, replaceable construction.', benefit: 'Replaceable parts can support longer product use when engineered and tested.' },
    { id: 'studio-frame', title: 'Reinforced headband', label: 'Frame structure', description: 'The thicker upper band gives the Studio model a more substantial profile than the lightweight Air concept.', benefit: 'The frame is a defining structural and visual component.' },
    { id: 'studio-hinge', title: 'Adjustable joint concept', label: 'Connection detail', description: 'The hinge area is highlighted as a separate design zone. No durability or adjustment specification is being claimed.', benefit: 'A well-resolved joint is important to the overall assembly.' },
  ]),
  build([
    { id: 'air-shell', title: 'Compact earcup', label: 'Lightweight form', description: 'A reduced earcup profile gives Air a lighter, more compact appearance in the collection.', benefit: 'A compact silhouette communicates portability at a glance.' },
    { id: 'air-edge', title: 'Slim outer rim', label: 'Minimal finish', description: 'The narrow rim keeps the outer face visually simple and reinforces the pared-back design language.', benefit: 'A restrained edge detail keeps the overall form visually light.' },
    { id: 'air-pad', title: 'Compact cushion', label: 'Contact area', description: 'The cushion is scaled to suit the smaller earcup concept. Actual fit and comfort would need physical testing.', benefit: 'The contact area needs to balance compact proportions and fit.' },
    { id: 'air-band', title: 'Slim headband', label: 'Light frame', description: 'A slimmer band and lighter visual profile distinguish Air from the more substantial Studio model.', benefit: 'The band contributes strongly to the impression of lightness.' },
    { id: 'air-joint', title: 'Compact connector', label: 'Fold detail', description: 'The connector is kept visually small to maintain the clean, portable appearance.', benefit: 'A compact joint can help preserve a streamlined silhouette.' },
  ]),
  build([
    { id: 'pulse-shell', title: 'Bold earcup housing', label: 'Statement form', description: 'The larger outer housing gives Pulse a stronger visual presence for an entertainment-focused concept.', benefit: 'A bold silhouette helps the product stand out in a collection.' },
    { id: 'pulse-ring', title: 'Layered outer ring', label: 'Visual accent', description: 'The wider metallic ring adds depth and a more expressive appearance to the earcup.', benefit: 'Layering creates visual depth across the product face.' },
    { id: 'pulse-cushion', title: 'Deep cushion profile', label: 'Contact area', description: 'A fuller cushion profile supports the immersive look of the design. Comfort and acoustic performance are not yet verified.', benefit: 'The cushion profile is an important part of the over-ear design.' },
    { id: 'pulse-band', title: 'Balanced headband', label: 'Upper frame', description: 'The curved band balances the larger earcups and keeps the overall silhouette cohesive.', benefit: 'Good proportions help a larger design feel intentional.' },
    { id: 'pulse-joint', title: 'Side connection', label: 'Structural detail', description: 'The side connector is designed as a visible transition between the headband and larger earcup.', benefit: 'A clear transition makes the product construction easier to read.' },
  ]),
  build([
    { id: 'play-shell', title: 'Gaming earcup', label: 'Angular housing', description: 'The stronger outer profile gives Play a more technical, gaming-oriented appearance.', benefit: 'Distinct geometry gives a gaming concept its own identity.' },
    { id: 'play-trim', title: 'Accent surround', label: 'Detail finish', description: 'A pronounced outer surround frames the earcup and creates a clear visual boundary.', benefit: 'A contrasting surround adds definition to the earcup.' },
    { id: 'play-pad', title: 'Padded ear contact', label: 'Contact area', description: 'The dark inner cushion contrasts with the outer housing. Its material and long-session comfort would need testing.', benefit: 'The contact area is a central consideration for extended use.' },
    { id: 'play-band', title: 'Supportive upper band', label: 'Frame structure', description: 'The upper band balances the heavier-looking earcups and completes the gaming headset silhouette.', benefit: 'A balanced frame helps the design feel stable and unified.' },
    { id: 'play-mic', title: 'Microphone detail', label: 'Communication feature', description: 'A short microphone boom is included as a visual design cue. No microphone performance is implied by this concept model.', benefit: 'The microphone is a defining visual feature of a gaming headset.' },
  ]),
  build([
    { id: 'signature-shell', title: 'Open-back inspired cup', label: 'Outer architecture', description: 'Layered circular detailing references the open-back form language of dedicated listening headphones.', benefit: 'An open-back inspired design has a distinct visual identity.' },
    { id: 'signature-rings', title: 'Concentric grille rings', label: 'Fine detailing', description: 'Concentric rings create depth and precision across the outer earcup face.', benefit: 'Fine circular detailing gives the Signature model its refined character.' },
    { id: 'signature-pad', title: 'Cushion profile', label: 'Contact area', description: 'The cushion provides a soft visual contrast against the detailed outer cup. Fit and comfort are not tested.', benefit: 'The cushion balances the detailed exterior with a softer contact area.' },
    { id: 'signature-band', title: 'Premium frame', label: 'Upper structure', description: 'The metallic band and clean arc are intended to give Signature a composed, premium silhouette.', benefit: 'The frame ties the refined earcup details into one design.' },
    { id: 'signature-joint', title: 'Precision connector', label: 'Assembly detail', description: 'The connector joins the frame to the earcup while maintaining the minimal visual language.', benefit: 'A considered joint helps preserve a clean overall finish.' },
  ]),
]
