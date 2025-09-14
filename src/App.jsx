import { Canvas } from "@react-three/fiber"
import { OrbitControls, useGLTF, useAnimations } from "@react-three/drei"
import { useRef, useState } from "react"
import * as THREE from "three"
import "./App.css"

const App = () => {
  function InteractiveCar() {
    const group = useRef()
    const { scene, animations } = useGLTF("/newmodel/Cupra_Terramar_Hero_Purple_GLB.glb")
    const { actions } = useAnimations(animations, group)

    // Track state of each door and tailgate
    const [doors, setDoors] = useState({
      tailgate: false,
      rearRight: false,
      rearLeft: false,
      frontRight: false,
      frontLeft: false
    })

    const toggleAnimation = (animName, key) => {
      if (!actions[animName]) return

      const isOpen = doors[key]
      if (isOpen) {
        // Close
        actions[animName].stop()
        actions[animName].reset()
      } else {
        // Open
        actions[animName].play()
        actions[animName].setLoop(THREE.LoopOnce, 1)
        actions[animName].clampWhenFinished = true
      }

      setDoors(prev => ({ ...prev, [key]: !prev[key] }))
    }

    return (
      <primitive
        ref={group}
        object={scene}
        scale={2}
        onPointerDown={(e) => {
          e.stopPropagation()

          // Log clicked mesh
          console.log("Clicked object:", e.object)
          console.log("Clicked object name:", e.object.name)
          console.log("Parent name:", e.object.parent.name)

          // Example: toggle door by matching actual mesh name
          const clickedName = e.object.name || e.object.parent.name

          if (clickedName.includes("TAILGATE")) toggleAnimation("anim_TAILGATE_0", "tailgate")
          if (clickedName.includes("REAR_RIGHT")) toggleAnimation("anim_DOOR_REAR_RIGHT_1", "rearRight")
          if (clickedName.includes("REAR_LEFT")) toggleAnimation("anim_DOOR_REAR_LEFT_2", "rearLeft")
          if (clickedName.includes("FRONT_RIGHT")) toggleAnimation("anim_DOOR_FRONT_RIGHT_3", "frontRight")
          if (clickedName.includes("FRONT_LEFT")) toggleAnimation("anim_DOOR_FRONT_LEFT_4", "frontLeft")
        }}
      />

    )
  }

  return (
    <div className="main_div">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <InteractiveCar />
        <OrbitControls />
      </Canvas>
    </div>
  )
}

export default App
