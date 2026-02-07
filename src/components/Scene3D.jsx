import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function GlassIcosahedron() {
    const meshRef = useRef()
    const wireframeRef = useRef()

    useFrame((state) => {
        const time = state.clock.elapsedTime

        if (meshRef.current) {
            // Continuous rotation
            meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.2
            meshRef.current.rotation.y += 0.002
            meshRef.current.rotation.z = Math.cos(time * 0.2) * 0.1

            if (wireframeRef.current) {
                wireframeRef.current.rotation.copy(meshRef.current.rotation)
            }
        }
    })

    return (
        <Float
            speed={1.5}
            rotationIntensity={0.3}
            floatIntensity={0.3}
        >
            <group>
                {/* Main glass mesh */}
                <mesh ref={meshRef}>
                    <icosahedronGeometry args={[1.5, 1]} />
                    <meshPhysicalMaterial
                        color="#ffffff"
                        metalness={0.1}
                        roughness={0.05}
                        transmission={0.9}
                        thickness={0.5}
                        transparent
                        opacity={0.8}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                        envMapIntensity={0.5}
                    />
                </mesh>

                {/* Wireframe overlay */}
                <mesh ref={wireframeRef}>
                    <icosahedronGeometry args={[1.55, 1]} />
                    <meshBasicMaterial
                        color="#ffffff"
                        wireframe
                        transparent
                        opacity={0.2}
                    />
                </mesh>
            </group>
        </Float>
    )
}

function Particles() {
    const pointsRef = useRef()

    const { positions, originalPositions } = useMemo(() => {
        const count = 60
        const positions = new Float32Array(count * 3)
        const originalPositions = new Float32Array(count * 3)

        for (let i = 0; i < count; i++) {
            const i3 = i * 3
            const radius = 3 + Math.random() * 4
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos((Math.random() * 2) - 1)

            positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
            positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
            positions[i3 + 2] = radius * Math.cos(phi)

            originalPositions[i3] = positions[i3]
            originalPositions[i3 + 1] = positions[i3 + 1]
            originalPositions[i3 + 2] = positions[i3 + 2]
        }

        return { positions, originalPositions }
    }, [])

    useFrame((state) => {
        if (!pointsRef.current) return

        const time = state.clock.elapsedTime
        const positionArray = pointsRef.current.geometry.attributes.position.array

        for (let i = 0; i < positionArray.length / 3; i++) {
            const i3 = i * 3
            // Floating motion
            const floatOffset = Math.sin(time * 0.4 + i * 0.15) * 0.25
            positionArray[i3 + 1] = originalPositions[i3 + 1] + floatOffset
        }

        pointsRef.current.geometry.attributes.position.needsUpdate = true
        pointsRef.current.rotation.y = time * 0.015
    })

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.04}
                color="#ffffff"
                transparent
                opacity={0.5}
                sizeAttenuation
            />
        </points>
    )
}

export default function Scene3D() {
    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background: 'radial-gradient(circle at center, #0a0a0a 0%, #000000 100%)'
        }}>
            <Canvas
                camera={{ position: [0, 0, 6], fov: 45 }}
                dpr={[1, 1.5]}
                gl={{
                    antialias: false,
                    alpha: true,
                    powerPreference: "high-performance",
                    stencil: false,
                    depth: true
                }}
                performance={{ min: 0.5 }}
            >
                <color attach="background" args={['#000000']} />

                {/* Simplified Lighting */}
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={0.8} />
                <pointLight position={[-3, 2, 2]} intensity={0.3} color="#ffffff" />

                {/* 3D Objects */}
                <GlassIcosahedron />
                <Particles />
            </Canvas>
        </div>
    )
}
