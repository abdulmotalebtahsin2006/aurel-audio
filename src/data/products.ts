export type AurelProduct = {
  id: string
  name: string
  category: string
  description: string
  number: string
  concept: string
}

export const products: AurelProduct[] = [
  { id: 'aurel-one', name: 'Aurel One', category: 'Everyday wireless', description: 'A considered everyday headphone concept.', number: '01', concept: 'Everyday icon' },
  { id: 'aurel-studio', name: 'Aurel Studio', category: 'Studio listening', description: 'A focused design concept for attentive listening.', number: '02', concept: 'Studio essential' },
  { id: 'aurel-air', name: 'Aurel Air', category: 'Lightweight wireless', description: 'A lighter, more portable headphone concept.', number: '03', concept: 'Made to move' },
  { id: 'aurel-pulse', name: 'Aurel Pulse', category: 'Entertainment', description: 'A bold design concept for immersive entertainment.', number: '04', concept: 'Feel the moment' },
  { id: 'aurel-play', name: 'Aurel Play', category: 'Gaming', description: 'A gaming-focused headphone design concept.', number: '05', concept: 'Inside the game' },
  { id: 'aurel-signature', name: 'Aurel Signature', category: 'Open-back premium', description: 'An open-back design concept for dedicated listening.', number: '06', concept: 'The listening room' },
]
