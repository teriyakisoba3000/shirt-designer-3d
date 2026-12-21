import { Suspense, useMemo } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { CameraControls, Center, Environment, useGLTF } from '@react-three/drei'

function Shirt() {
  const { scene } = useGLTF('/models/tshirt.glb')

  // Scale the model so its largest dimension is 1 unit
  const scale = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene)
    const size = box.getSize(new THREE.Vector3())
    return 1 / Math.max(size.x, size.y, size.z)
  }, [scene])

  return <primitive object={scene} scale={scale} />
}

export default function App() {
  return (
    <div className="h-screen w-screen bg-neutral-100">
      <Canvas camera={{ position: [0, 0, 2.5], fov: 35 }} gl={{ preserveDrawingBuffer: true }}>
        <ambientLight intensity={0.5} />
        <Environment preset="city" />
        <Suspense fallback={null}>
          <Center>
            <Shirt />
          </Center>
        </Suspense>
        <CameraControls minDistance={1} maxDistance={4} />
      </Canvas>
    </div>
  )
}