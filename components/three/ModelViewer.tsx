"use client"

import { Suspense, memo, useEffect, useMemo, useRef, useState } from "react"
import { Canvas } from "@react-three/fiber"
import {
    OrbitControls,
    PerspectiveCamera,
    Stage,
    useGLTF,
} from "@react-three/drei"
import * as THREE from "three"
import { isIOS } from "@/utils/isIOS"
import "@/lib/three-config"
import type { ModelLightingProfile } from "@/data/site-data"

type ModelViewerProps = {
    modelPath: string
    rotation?: [number, number, number]
    position?: [number, number, number]
    scale?: [number, number, number] | number
    lighting?: ModelLightingProfile
}

type TunedStandardMaterial = THREE.MeshStandardMaterial & {
    specularIntensity?: number
    specularColor?: THREE.Color
}

const hasMaterialOverrides = (lighting: ModelLightingProfile) =>
    lighting.metalnessScale !== undefined ||
    lighting.roughnessScale !== undefined ||
    lighting.envMapIntensity !== undefined ||
    lighting.specularIntensity !== undefined ||
    lighting.specularColorClamp !== undefined

function applyLightingProfile(material: THREE.Material, lighting: ModelLightingProfile): THREE.Material {
    const standard = material as TunedStandardMaterial
    if (!standard.isMeshStandardMaterial) return material

    const tuned = material.clone() as TunedStandardMaterial

    if (lighting.metalnessScale !== undefined) {
        tuned.metalness = THREE.MathUtils.clamp(tuned.metalness * lighting.metalnessScale, 0, 1)
    }
    if (lighting.roughnessScale !== undefined) {
        tuned.roughness = THREE.MathUtils.clamp(tuned.roughness * lighting.roughnessScale, 0, 1)
    }
    if (lighting.envMapIntensity !== undefined) {
        tuned.envMapIntensity = lighting.envMapIntensity
    }
    if (lighting.specularIntensity !== undefined && tuned.specularIntensity !== undefined) {
        tuned.specularIntensity = lighting.specularIntensity
    }
    if (lighting.specularColorClamp !== undefined && tuned.specularColor) {
        const max = lighting.specularColorClamp
        tuned.specularColor.setRGB(
            Math.min(tuned.specularColor.r, max),
            Math.min(tuned.specularColor.g, max),
            Math.min(tuned.specularColor.b, max)
        )
    }

    tuned.needsUpdate = true
    return tuned
}

function Model({ url, rotation, position, scale, lighting }: { url: string } & Omit<ModelViewerProps, "modelPath">) {
    const { scene } = useGLTF(url)

    // Clone the cached scene so centering one viewer never moves another one.
    const { clonedScene, tunedMaterials } = useMemo(() => {
        const clone = scene.clone()
        const box = new THREE.Box3().setFromObject(clone)
        const center = box.getCenter(new THREE.Vector3())
        clone.position.sub(center)

        const tunedMaterials: THREE.Material[] = []
        const tunedByOriginal = new Map<THREE.Material, THREE.Material>()

        if (lighting && hasMaterialOverrides(lighting)) {
            clone.traverse((child) => {
                const mesh = child as THREE.Mesh
                if (!mesh.isMesh) return

                const tune = (material: THREE.Material) => {
                    const existing = tunedByOriginal.get(material)
                    if (existing) return existing

                    const tuned = applyLightingProfile(material, lighting)
                    if (tuned !== material) {
                        tunedByOriginal.set(material, tuned)
                        tunedMaterials.push(tuned)
                    }
                    return tuned
                }

                if (Array.isArray(mesh.material)) {
                    mesh.material = mesh.material.map(tune)
                } else if (mesh.material) {
                    mesh.material = tune(mesh.material)
                }
            })
        }

        return { clonedScene: clone, tunedMaterials }
    }, [scene, lighting])

    // The tuned materials are clones of the cached scene's materials. Dispose
    // only those clones when this viewer unmounts; shared textures stay cached.
    useEffect(() => {
        return () => {
            for (const material of tunedMaterials) material.dispose()
        }
    }, [tunedMaterials])

    return <primitive object={clonedScene} dispose={null} rotation={rotation} position={position} scale={scale} />
}

function ModelViewerComponent({ modelPath, rotation, position, scale, lighting }: ModelViewerProps) {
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
                            intensity={lighting?.stageIntensity ?? 0.5}
                            environment="city"
                            preset={lighting?.stagePreset ?? "rembrandt"}
                        >
                            <Model
                                url={modelPath}
                                rotation={rotation}
                                position={position}
                                scale={scale}
                                lighting={lighting}
                            />
                        </Stage>

                        {lighting?.rimLight && (
                            <>
                                <directionalLight position={[-4, 3, -5]} intensity={1.2} color="#7dd3fc" />
                                <directionalLight position={[5, 1, 4]} intensity={0.4} color="#ffd9b3" />
                            </>
                        )}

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
