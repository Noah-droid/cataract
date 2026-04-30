import React from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

export default function Eye(props) {
  const corneaTex = useTexture('/assets/01_cornea.png')
  const irisTex = useTexture('/assets/03_iris.png')
  const lensTex = useTexture('/assets/04_lens.png')
  const retinaTex = useTexture('/assets/07_retina.png')

  return (
    <group {...props} rotation={[Math.PI / 2, 0, 0]}>
      <mesh position={[0, 0, -2.5]}>
        <sphereGeometry args={[4, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial map={retinaTex} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0, 0, -1.0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial 
          map={lensTex} 
          transparent 
          opacity={0.9} 
          emissive='#ffffff'
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0.2]}>
        <ringGeometry args={[0.5, 3, 64]} />
        <meshStandardMaterial map={irisTex} transparent side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0, 0, 0.5]}>
        <sphereGeometry args={[3.2, 32, 32, 0, Math.PI * 2, 0, Math.PI / 3]} />
        <meshPhysicalMaterial 
          map={corneaTex}
          transparent 
          opacity={0.4}
          roughness={0}
          transmission={0.5}
          thickness={1}
          clearcoat={1}
        />
      </mesh>
    </group>
  )
}
