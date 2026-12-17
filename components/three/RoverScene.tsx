'use client';
import { useState, useEffect, useRef } from 'react';
import { OrbitControls, Environment } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { Rover } from './Rover';

interface RoverSceneProps {
    onLoaded?: () => void;
    mousePosition?: { x: number; y: number };
    /** When true the reveal animation (camera dolly + assembly) starts. */
    start?: boolean;
}

export function RoverScene({ onLoaded, mousePosition, start = false }: RoverSceneProps) {
    const [zoomEnabled, setZoomEnabled] = useState(false);

    const { camera, size } = useThree();
    const baseZ = useRef(4.5);
    const startTime = useRef<number | null>(null);

    useEffect(() => {
        const aspect = size.width / size.height;
        const nextBase = aspect < 1 ? 4.5 / aspect : 4.5;
        baseZ.current = nextBase;

        if (!start) {
            camera.position.z = nextBase * 1.25;
            startTime.current = null;
        }
        camera.updateProjectionMatrix();
    }, [camera, size, start]);

    // Cinematic dolly: start slightly further away and glide in as the rover assembles.
    useFrame((state) => {
        const base = baseZ.current;

        if (!start) {
            camera.position.z = base * 1.25;
            startTime.current = null;
            return;
        }

        if (startTime.current === null) {
            startTime.current = state.clock.getElapsedTime();
        }

        const progress = Math.min((state.clock.getElapsedTime() - startTime.current) / 2.6, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        camera.position.z = base * (1.25 - 0.25 * eased);
    });

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => e.key === 'Control' && setZoomEnabled(true);
        const onKeyUp = (e: KeyboardEvent) => e.key === 'Control' && setZoomEnabled(false);
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
        };
    }, []);

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches);
        checkMobile(); // Check on mount
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // On mobile: Force specific "look" direction (Down-Left) permanently
    const effectiveMousePosition = isMobile
        ? { x: -0.2, y: 0.2 }
        : mousePosition;

    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight
                position={[10, 10, 5]}
                intensity={1}
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-bias={-0.0001}
            />

            {/* Optional: Add environment for better metal reflections */}
            <Environment preset="city" />

            {!isMobile && (
                <OrbitControls enableZoom={zoomEnabled} enablePan={false} enableRotate={false} />
            )}

            {/* Rover with time-based animation and cursor following */}
            <Rover
                onLoaded={onLoaded}
                mousePosition={effectiveMousePosition}
                isMobile={isMobile}
                start={start}
            />
        </>
    );
}
