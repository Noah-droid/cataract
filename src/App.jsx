import React, { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei'
import Eye from './components/Eye'
import HUD from './components/HUD'

function App() {
  const [score, setScore] = useState(100)
  const [activeTool, setActiveTool] = useState('keratome')
  const [step, setStep] = useState('Patient Prep')

  return (
    <div className='app-container'>
      <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 9999, color: 'white', fontSize: '10px', opacity: 0.5 }}>
        ENGINE STATUS: ACTIVE | STEP: {step}
      </div>

      <Canvas shadows camera={{ position: [0, 0, 15], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <Eye scale={1} position={[0, 0, 0]} />
          <Environment preset="city" />
        </Suspense>

        <ContactShadows position={[0, -4.5, 0]} scale={20} blur={2} far={4.5} />
        <OrbitControls enablePan={true} enableZoom={true} />
      </Canvas>

      <HUD 
        score={score} 
        activeTool={activeTool} 
        step={step} 
        onNextStep={() => setStep('Corneal Incision')}
      />
    </div>
  )
}

export default App
