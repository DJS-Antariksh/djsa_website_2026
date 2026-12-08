"use client"

import { Suspense, memo, useEffect, useMemo, useRef, useState } from "react"
import { Canvas } from "@react-three/fiber"
import {
    Environment,
    Lightformer,
    OrbitControls,
    PerspectiveCamera,
    Stage,
    useGLTF,
} from "@react-three/drei"
import * as THREE from "three"
import { isIOS } from "@/utils/isIOS"
import "@/lib/three-config"

type ModelViewerProps = {
    modelPath: string
    rotation?: [number, number, number]
    position?: [number, number, number]
    scale?: [number, number, number] | number
}

function Model({ url, rotation, position, scale }: { url: string } & Omit<ModelViewerProps, "modelPath">) {
    const { scene } = useGLTF(url)

    // Clone the cached scene so centering one viewer never moves another one.
    const clonedScene = useMemo(() => {
        const clone = scene.clone()
        const box = new THREE.Box3().setFromObject(clone)
        const center = box.getCenter(new THREE.Vector3())
        clone.position.sub(center)
        return clone
    }, [scene])

    return <primitive object={clonedScene} dispose={null} rotation={rotation} position={position} scale={scale} />
}

function ModelViewerComponent({ modelPath, rotation, position, scale }: ModelViewerProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [isIOSDevice, setIsIOSDevice] = useState(false)
    const [viewer, setViewer] = useState<{ active: boolean; poster: string | null }>({
        active: false,
        poster: null,
    })

    useEffect(() => {
        setIsIOSDevice(isIOS())
    }, [])

    useEffect(() => {
        const el = containerRef.current
        if (!el) return

        const capturePoster = () => {
            const canvas = el.querySelector("canvas")
            if (!canvas) return null
            try {
                return canvas.toDataURL("image/webp", 0.82)
            } catch {
                return null
            }
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Clear the old poster so it cannot ghost behind the live canvas.
                    setViewer({ active: true, poster: null })
                } else {
                    // Grab the last frame before React drops the canvas, then keep
                    // just an image in its place. This caps live WebGL contexts at
                    // roughly one or two instead of one per fleet entry.
                    setViewer((prev) =>
                        prev.active ? { active: false, poster: capturePoster() ?? prev.poster } : prev
                    )
                }
            },
            { rootMargin: isIOSDevice ? "0px" : "250px" }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [isIOSDevice])

    return (
        <div ref={containerRef} className="w-full h-full relative">
            {viewer.poster && !viewer.active && (
                <img
                    src={viewer.poster}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-contain"
                />
            )}

            {viewer.active && (
                <Canvas
                    className="w-full h-full"
                    dpr={[1, 1.5]}
                    gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
                    frameloop="always"
                >
                    <Suspense fallback={null}>
                        <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={50} />
                        <Stage
                            key={modelPath}
                            adjustCamera={1.2}
                            intensity={0.5}
                            environment={null}
                            shadows={false}
                            preset="rembrandt"
                        >
                            <Model
                                url={modelPath}
                                rotation={rotation}
                                position={position}
                                scale={scale}
                            />
                        </Stage>

                        {/* Local reflection environment — no remote HDRI request. */}
                        <Environment resolution={64} frames={1}>
                            <Lightformer intensity={2} position={[0, 6, -9]} scale={[12, 12, 1]} />
                            <Lightformer
                                intensity={1.2}
                                position={[-6, 2, -1]}
                                rotation-y={Math.PI / 2}
                                scale={[20, 0.1, 1]}
                            />
                            <Lightformer
                                intensity={1.2}
                                position={[6, -2, 1]}
                                rotation-y={-Math.PI / 2}
                                scale={[20, 1, 1]}
                            />
                        </Environment>

                        <OrbitControls
                            makeDefault
                            autoRotate
                            autoRotateSpeed={0.5}
                            enableZoom={false}
                            enablePan={false}
                            minPolarAngle={Math.PI / 4}
                            maxPolarAngle={Math.PI / 1.5}
                        />
                    </Suspense>
                </Canvas>
            )}
        </div>
    )
}

const ModelViewer = memo(ModelViewerComponent)

export default ModelViewer
