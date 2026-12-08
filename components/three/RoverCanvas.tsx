import { PerspectiveCamera } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { RoverScene } from './RoverScene';
import { Suspense, useState, useCallback, memo, useRef, useEffect } from 'react';
import { isIOS } from "@/utils/isIOS";

interface RoverCanvasProps {
    onLoaded?: () => void;
    /** When true, start the reveal animation (assembly + camera dolly). */
    start?: boolean;
}

function RoverCanvasComponent({ onLoaded, start = false }: RoverCanvasProps) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [inView, setInView] = useState(false);
    const [hasAppeared, setHasAppeared] = useState(false);
    const [isIOSDevice, setIsIOSDevice] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsIOSDevice(isIOS());
    }, []);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(([entry]) => {
            const isVisible = entry.isIntersecting;
            setInView(isVisible);
            if (isVisible) {
                setHasAppeared(true);
            }
        }, { rootMargin: '200px' }); // Render just before entering viewport

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePosition({ x, y });
    }, []);

    return (
        <div
            ref={containerRef}
            className="w-full h-screen sticky top-0 pointer-events-none md:pointer-events-auto"
            onMouseMove={handleMouseMove}
        >
            {(isIOSDevice ? inView : hasAppeared) ? (
                <Canvas
                    className="w-full h-full pointer-events-none md:pointer-events-auto"
                    style={{ touchAction: 'auto' }}
                    dpr={[1, 1.5]}
                    gl={{ antialias: true, alpha: true }}
                    frameloop={inView ? "always" : "never"}
                >
                    <Suspense fallback={null}>
                        <PerspectiveCamera makeDefault position={[0, 0, 4.5]} fov={45} />
                        <RoverScene onLoaded={onLoaded} mousePosition={mousePosition} start={start} />
                    </Suspense>
                </Canvas>
            ) : null}
        </div>
    );
}

export const RoverCanvas = memo(RoverCanvasComponent);
