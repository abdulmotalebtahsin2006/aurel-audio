import { Html } from '@react-three/drei'
import { useCallback, useMemo } from 'react'
import { CatmullRomCurve3, Vector3, type Group } from 'three'
import type { AurelFeature } from '../data/aurelOneFeatures'

type Props = {
  features: AurelFeature[]
  onSelectFeature: (feature: AurelFeature) => void
  activeFeatureId: string | null
  onModelReady: (index: number, group: Group) => void
  onStudioPartReady: (part: 'band' | 'leftCup' | 'rightCup', group: Group) => void
  modelIndex: number
  interactive: boolean
}

const palettes = [
  { shell: '#555f5d', metal: '#c2c8c1', cushion: '#252d2d', accent: '#87998a' },
  { shell: '#454b4e', metal: '#aeb5b8', cushion: '#202427', accent: '#8c9a9f' },
  { shell: '#d5d8d0', metal: '#aeb8ad', cushion: '#858e86', accent: '#9cae9c' },
  { shell: '#414a50', metal: '#aebac1', cushion: '#20272c', accent: '#8ca6ae' },
  { shell: '#343a40', metal: '#9da9ae', cushion: '#1b2025', accent: '#9aabb0' },
  { shell: '#737b78', metal: '#d2d2c9', cushion: '#303735', accent: '#b9c3b7' },
]

export default function HeadphoneModel({ features, onSelectFeature, activeFeatureId, onModelReady, onStudioPartReady, modelIndex, interactive }: Props) {
  const setGroupRef = useCallback((group: Group | null) => {
    if (group) onModelReady(modelIndex, group)
  }, [modelIndex, onModelReady])

  const bandCurve = useMemo(() => new CatmullRomCurve3([
    new Vector3(-1.12, -0.05, 0),
    new Vector3(-1.22, 0.92, 0),
    new Vector3(-0.72, 1.65, 0),
    new Vector3(0, 1.88, 0),
    new Vector3(0.72, 1.65, 0),
    new Vector3(1.22, 0.92, 0),
    new Vector3(1.12, -0.05, 0),
  ]), [])
  const setBandRef = useCallback((group: Group | null) => {
    if (group && modelIndex === 1) onStudioPartReady('band', group)
  }, [modelIndex, onStudioPartReady])
  const setLeftCupRef = useCallback((group: Group | null) => {
    if (group && modelIndex === 1) onStudioPartReady('leftCup', group)
  }, [modelIndex, onStudioPartReady])
  const setRightCupRef = useCallback((group: Group | null) => {
    if (group && modelIndex === 1) onStudioPartReady('rightCup', group)
  }, [modelIndex, onStudioPartReady])
  const palette = palettes[modelIndex] ?? palettes[0]
  const earcupScale = modelIndex === 2 ? 0.84 : modelIndex === 3 || modelIndex === 4 ? 1.12 : modelIndex === 5 ? 1.04 : 1
  const bandRadius = modelIndex === 1 ? 0.13 : modelIndex === 2 ? 0.075 : 0.105

  return (
    <group ref={setGroupRef} position={[0, -0.05, 0]} scale={modelIndex === 2 ? 0.84 : modelIndex === 5 ? 1.02 : 0.92}>
      <group ref={setBandRef}>
        <mesh>
          <tubeGeometry args={[bandCurve, 72, bandRadius, 16, false]} />
          <meshStandardMaterial color={palette.metal} metalness={0.72} roughness={0.28} />
        </mesh>
        <mesh position={[0, 1.42, -0.015]} scale={[0.64, 0.16, 0.16]}>
          <sphereGeometry args={[1, 32, 20]} />
          <meshStandardMaterial color={palette.cushion} roughness={0.88} />
        </mesh>
      </group>

      {[-1, 1].map((side) => (
        <group key={side} ref={modelIndex === 1 ? (side < 0 ? setLeftCupRef : setRightCupRef) : undefined} position={[side * 1.15, -0.2, 0]} scale={earcupScale}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[modelIndex === 2 ? 0.43 : 0.49, modelIndex === 2 ? 0.43 : 0.49, 0.34, 48]} />
            <meshStandardMaterial color={palette.shell} metalness={modelIndex === 5 ? 0.82 : 0.62} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.19]}>
            <torusGeometry args={[0.43, modelIndex === 4 ? 0.095 : 0.075, 16, 64]} />
            <meshStandardMaterial color={palette.metal} metalness={0.7} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0, 0.225]}>
            <circleGeometry args={[0.365, 48]} />
            <meshStandardMaterial color={palette.cushion} roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.24]}>
            <circleGeometry args={[modelIndex === 5 ? 0.31 : 0.27, 48]} />
            <meshStandardMaterial color={palette.shell} roughness={0.78} />
          </mesh>
          <mesh position={[0, 0, 0.255]}>
            <circleGeometry args={[0.12, 48]} />
            <meshStandardMaterial color={palette.accent} metalness={0.35} roughness={0.45} />
          </mesh>
          {modelIndex === 5 && Array.from({ length: 3 }, (_, ring) => (
            <mesh key={ring} position={[0, 0, 0.265 + ring * 0.002]}>
              <torusGeometry args={[0.17 + ring * 0.075, 0.008, 8, 48]} />
              <meshStandardMaterial color={palette.metal} metalness={0.55} roughness={0.4} />
            </mesh>
          ))}
          <mesh position={[side * -0.04, 0.48, -0.01]} rotation={[0, 0, side * -0.13]}>
            <boxGeometry args={[0.16, 0.66, 0.13]} />
            <meshStandardMaterial color={palette.metal} metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {modelIndex === 4 && (
        <group position={[1.18, -0.55, 0.12]} rotation={[0, 0, -0.45]}>
          <mesh position={[0.1, -0.16, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.42, 12]} />
            <meshStandardMaterial color={palette.metal} metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0.2, -0.36, 0]}>
            <sphereGeometry args={[0.075, 16, 12]} />
            <meshStandardMaterial color={palette.shell} roughness={0.5} />
          </mesh>
        </group>
      )}

      {interactive && features.map((feature) => (
        <Html key={feature.id} position={feature.position} center distanceFactor={7} zIndexRange={[20, 0]}>
          <button
            type="button"
            className={`feature-hotspot ${activeFeatureId === feature.id ? 'feature-hotspot--active' : ''}`}
            onClick={(event) => {
              event.stopPropagation()
              onSelectFeature(feature)
            }}
            aria-label={`Explore ${feature.title}`}
            title={feature.title}
          >
            <span>{feature.number}</span>
          </button>
        </Html>
      ))}
    </group>
  )
}
