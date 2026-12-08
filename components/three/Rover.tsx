'use client';
import React, { useLayoutEffect, useEffect, useRef, useState, useMemo } from 'react';
import { useFrame, ThreeElements, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { HERO_MODEL } from '@/lib/three-config';

// Start the download as soon as this chunk is evaluated, rather than waiting
// for the first render. The same cached model is reused by the rover section.
useGLTF.preload(HERO_MODEL);

type InitialTransform = { position: THREE.Vector3; rotation: THREE.Euler };

type RoverProps = ThreeElements['group'] & {
    onLoaded?: () => void;
    mousePosition?: { x: number; y: number };
    isMobile?: boolean;
    hasInteracted?: boolean; // New prop
    /** When true the assembly animation starts. Until then the rover stays exploded. */
    start?: boolean;
};

export function Rover({ onLoaded, mousePosition, isMobile, hasInteracted, start = false, ...props }: RoverProps) {
    // Shared with the home-page rover viewer, so the model is only downloaded once.
    const { scene } = useGLTF(HERO_MODEL);
    const groupRef = useRef<THREE.Group>(null);

    // Store original transforms for each mesh
    const initialTransforms = useRef<Record<string, InitialTransform>>({});
    const explosionOffsets = useRef<Record<string, THREE.Vector3>>({});
    const assemblyDelays = useRef<Record<string, number>>({});
    const allMeshesRef = useRef<THREE.Mesh[]>([]);

    // Animation state
    const [phase, setPhase] = useState<'loading' | 'exploded' | 'assembling' | 'complete'>('loading');
    const animationStartTime = useRef<number | null>(null);
    const hasInitialized = useRef(false);

    // Configuration
    const EXPLOSION_DISTANCE = 4;
    const ANIMATION_DURATION = 4.2;
    const BASE_Y = -0.3;

    // Clone the scene to avoid conflicts - use useMemo to prevent re-cloning on every render
    const clonedScene = useMemo(() => {
        const clone = scene.clone();
        return clone;
    }, [scene]);

    useLayoutEffect(() => {
        // Prevent double initialization in strict mode
        if (hasInitialized.current) return;
        hasInitialized.current = true;

        // Rotate to face the screen (-90 degrees) first
        // This ensures the bounding box and center are calculated for the final orientation
        clonedScene.rotation.y = -Math.PI / 2;

        // Center the cloned scene at origin
        const box = new THREE.Box3().setFromObject(clonedScene);
        const center = box.getCenter(new THREE.Vector3());
        clonedScene.position.sub(center);

        // Reset refs
        allMeshesRef.current = [];
        initialTransforms.current = {};
        explosionOffsets.current = {};
        assemblyDelays.current = {};

        // Traverse and cache all mesh transforms
        clonedScene.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh;
                allMeshesRef.current.push(mesh);

                // Store original assembled position
                initialTransforms.current[mesh.uuid] = {
                    position: mesh.position.clone(),
                    rotation: mesh.rotation.clone(),
                };

                // Calculate explosion offset direction
                const worldPos = new THREE.Vector3();
                mesh.getWorldPosition(worldPos);

                // Use the mesh's local position relative to the centered scene
                // to determine direction (this gives us more varied directions)
                let direction = mesh.position.clone().normalize();

                // Add significant variation using the mesh uuid as seed
                // This ensures parts scatter in all directions (left, right, up, down, front, back)
                const seed = mesh.uuid.charCodeAt(0) + mesh.uuid.charCodeAt(1);
                const randomFactor = 0.8; // Increased for more directional variety

                direction.x += Math.sin(seed) * randomFactor;
                direction.y += Math.cos(seed * 2) * randomFactor;
                direction.z += Math.sin(seed * 3) * randomFactor;
                direction.normalize();

                // Fallback if direction is too small - assign random directions
                if (direction.length() < 0.1) {
                    direction = new THREE.Vector3(
                        (Math.sin(seed) * 2 - 1),       // -1 to 1 range
                        (Math.cos(seed) * 2 - 1),       // -1 to 1 range
                        (Math.sin(seed * 2) * 2 - 1)    // -1 to 1 range
                    ).normalize();
                }

                explosionOffsets.current[mesh.uuid] = direction.multiplyScalar(EXPLOSION_DISTANCE);

                // Stagger parts over the first ~35% of the timeline. Deterministic
                // so the assembly looks the same on every visit.
                assemblyDelays.current[mesh.uuid] = ((seed * 37) % 100) / 100 * 0.35;
            }
        });

        // Set initial EXPLODED state
        for (const mesh of allMeshesRef.current) {
            const initial = initialTransforms.current[mesh.uuid];
            const offset = explosionOffsets.current[mesh.uuid];
            if (initial && offset) {
                mesh.position.set(
                    initial.position.x + offset.x,
                    initial.position.y + offset.y,
                    initial.position.z + offset.z
                );
                mesh.rotation.y = initial.rotation.y + Math.PI * 0.2;
            }
        }

        setPhase('exploded');

        if (onLoaded) {
            onLoaded();
        }
    }, [clonedScene, onLoaded]);

    // Start assembly only once the loader has revealed the page.
    useEffect(() => {
        if (!start || phase !== 'exploded') return;
        const timer = setTimeout(() => {
            setPhase('assembling');
        }, 150);
        return () => clearTimeout(timer);
    }, [start, phase]);

    const { invalidate } = useThree();

    useFrame((state, delta) => {
        const group = groupRef.current;
        if (!group) return;

        // Assembly animation
        if (phase === 'assembling') {
            invalidate(); // Force rendering during animation
            if (animationStartTime.current === null) {
                animationStartTime.current = state.clock.getElapsedTime();
            }

            const elapsed = state.clock.getElapsedTime() - animationStartTime.current;
            const progress = Math.min(elapsed / ANIMATION_DURATION, 1);

            // Ease-out cubic for smooth deceleration
            const eased = 1 - Math.pow(1 - progress, 3);

            // Animate each mesh from exploded to assembled, with a per-part stagger.
            for (const mesh of allMeshesRef.current) {
                const initial = initialTransforms.current[mesh.uuid];
                const offset = explosionOffsets.current[mesh.uuid];
                if (initial && offset) {
                    const delay = assemblyDelays.current[mesh.uuid] ?? 0;
                    const partProgress = Math.min(Math.max((progress - delay) / (1 - delay), 0), 1);
                    const partEased = 1 - Math.pow(1 - partProgress, 3);

                    mesh.position.set(
                        initial.position.x + offset.x * (1 - partEased),
                        initial.position.y + offset.y * (1 - partEased),
                        initial.position.z + offset.z * (1 - partEased)
                    );
                    mesh.rotation.y = initial.rotation.y + Math.PI * 0.2 * (1 - partEased);
                }
            }

            // Camera/rover choreography: settle in from a slight turn and rise.
            group.rotation.y = -0.32 * (1 - eased);
            group.rotation.x = 0.06 * (1 - eased);
            group.position.y = BASE_Y + 0.12 * (1 - eased);

            // Animation complete - snap to exact positions
            if (progress >= 1) {
                for (const mesh of allMeshesRef.current) {
                    const initial = initialTransforms.current[mesh.uuid];
                    if (initial) {
                        mesh.position.copy(initial.position);
                        mesh.rotation.copy(initial.rotation);
                    }
                }
                group.rotation.y = 0;
                group.rotation.x = 0;
                group.position.y = BASE_Y;
                setPhase('complete');
            }
        }

        if (phase === 'complete') {
            const t = state.clock.getElapsedTime();

            // Slow idle float keeps the hero alive without a heavy animation.
            group.position.y = BASE_Y + Math.sin(t * 0.9) * 0.025;

            // Mouse following - high sensitivity, frame-rate independent damping.
            if (mousePosition) {
                invalidate();

                const targetY = mousePosition.x * Math.PI * 0.8;
                const targetX = mousePosition.y * Math.PI * 0.4;
                const factor = 1 - Math.exp(-8 * delta);

                group.rotation.y += (targetY - group.rotation.y) * factor;
                group.rotation.x += (targetX - group.rotation.x) * factor;
            }
        }
    });

    return (
        <group ref={groupRef} position={[0, BASE_Y, 0]} {...props}>
            <primitive object={clonedScene} dispose={null} />
        </group>
    );
}
