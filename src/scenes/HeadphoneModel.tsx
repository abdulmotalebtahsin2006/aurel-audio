import { Html } from '@react-three/drei'
import { useLayoutEffect, useMemo, type RefObject } from 'react'
import { CatmullRomCurve3, Vector3, type Group } from 'three'
import type { AurelFeature } from '../data/aurelOneFeatures'

type Props = {
  groupRef: RefObject<Group | null>
  features: AurelFeature[]
  onSelectFeature: (feature: AurelFeature) => void
  activeFeatureId: string | null
  onModelReady: (group: Group) => void
}

export default function HeadphoneModel({ groupRef, features, onSelectFeature, activeFeatureId, onModelReady }: Props) {
  useLayoutEffect(() => {
    if (groupRef.current) onModelReady(groupRef.current)
  }, [groupRef, onModelReady])

  const bandGeometry = useMemo(() => {
    const curve = new CatmullRomCurve3([
      new Vector3(-1.12, -0.05, 0),
      new Vector3(-1.22, 0.92, 0),
      new Vector3(-0.72, 1.65, 0),
      new Vector3(0, 1.88, 0),
      new Vector3(0.72, 1.65, 0),
      new Vector3(1.22, 0.92, 0),
      new Vector3(1.12, -0.05, 0),
    ])
    return { curve, geometry: undefined }
  }, [])

  return (
    <group ref={groupRef} position={[0, -0.05, 0]} scale={0.92}>
      <mesh>
        <tubeGeometry args={[bandGeometry.curve, 72, 0.105, 16, false]} />
        <meshStandardMaterial color="#9da4a1" metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh position={[0, 1.42, -0.015]} scale={[0.64, 0.16, 0.16]}>
        <sphereGeometry args={[1, 32, 20]} />
        <meshStandardMaterial color="#343b3a" roughness={0.88} />
      </mesh>

      {[-1, 1].map((side) => (
        <group key={side} position={[side * 1.15, -0.2, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.49, 0.49, 0.34, 48]} />
            <meshStandardMaterial color="#555d5d" metalness={0.62} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.19]}>
            <torusGeometry args={[0.43, 0.075, 16, 64]} />
            <meshStandardMaterial color="#c5c8c1" metalness={0.7} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0, 0.225]}>
            <circleGeometry args={[0.365, 48]} />
            <meshStandardMaterial color="#252d2d" roughness={0.68} />
          </mesh>
          <mesh position={[0, 0, 0.24]}>
            <circleGeometry args={[0.27, 48]} />
            <meshStandardMaterial color="#424b4a" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0, 0.255]}>
            <circleGeometry args={[0.12, 48]} />
            <meshStandardMaterial color="#8c9890" metalness={0.35} roughness={0.45} />
          </mesh>
          <mesh position={[side * -0.04, 0.48, -0.01]} rotation={[0, 0, side * -0.13]}>
            <boxGeometry args={[0.16, 0.66, 0.13]} />
            <meshStandardMaterial color="#777f7d" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {features.map((feature) => (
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
