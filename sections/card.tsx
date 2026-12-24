"use client";

import { useRef, useEffect, useState, type ChangeEvent } from "react";
import gsap from "gsap";
import { getImageLqip } from "@/lib/image-lqip";
import ImageLoadingOverlay from "@/components/ui/ImageLoadingOverlay";

interface TiltedCardProps {
  imageSrc: string;
  altText?: string;
  captionText?: string;
  descriptionText?: string;
  containerWidth?: number | string;
  containerHeight?: number | string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  showTooltip?: boolean;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
}

export default function TiltedCard({
  imageSrc,
  altText = "Tilted card image",
  captionText = "",
  descriptionText = "",
  containerWidth = 600,
  containerHeight = 400,
  rotateAmplitude = 14,
  scaleOnHover = 1.06,
  showTooltip = true,
  loading = "lazy",
  fetchPriority,
}: TiltedCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const imgElRef = useRef<HTMLImageElement | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(true);
  const placeholder = getImageLqip(imageSrc);

  useEffect(() => {
    const img = imgElRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
      setShowPlaceholder(false);
      return;
    }
    setIsLoaded(false);
    setShowPlaceholder(true);
    return () => {
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }
    };
  }, [imageSrc]);

  const handleImageLoad = (_event: ChangeEvent<HTMLImageElement>) => {
    setIsLoaded(true);
    if (revealTimerRef.current !== null) window.clearTimeout(revealTimerRef.current);
    revealTimerRef.current = window.setTimeout(() => {
      setShowPlaceholder(false);
      revealTimerRef.current = null;
    }, 900);
  };

  const handleImageError = () => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    setIsLoaded(true);
    setShowPlaceholder(false);
  };

  // GSAP hover tilt effect
  useEffect(() => {
    const card = cardRef.current;
    const image = imageRef.current;
    if (!card || !image) return;

    // Check if mobile (disable tilt on mobile)
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const offsetX = e.clientX - rect.left - rect.width / 2;
      const offsetY = e.clientY - rect.top - rect.height / 2;

      gsap.to(image, {
        rotateX: (-offsetY / (rect.height / 2)) * rotateAmplitude,
        rotateY: (offsetX / (rect.width / 2)) * rotateAmplitude,
        duration: 0.3,
        transformOrigin: "center center",
        ease: "power2.out",
      });
    };

    const handleMouseEnter = () => {
      gsap.to(image, { scale: scaleOnHover, duration: 0.3, ease: "power2.out" });
    };

    const handleMouseLeave = () => {
      gsap.to(image, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.3, ease: "power2.out" });
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [rotateAmplitude, scaleOnHover]);

  return (
    <figure
      ref={cardRef}
      className="relative [perspective:800px] flex flex-col items-center justify-center max-w-full"
      style={{ width: containerWidth, height: containerHeight }}
    >
      <div
        ref={imageRef}
        className="relative w-full h-full [transform-style:preserve-3d]"
      >
        {showPlaceholder && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[15px] bg-white/5"
          >
            {placeholder && (
              <img
                src={placeholder}
                alt=""
                className="h-full w-full scale-105 object-cover blur-sm"
              />
            )}
            <ImageLoadingOverlay visible={!isLoaded} />
          </div>
        )}
        <img
          ref={imgElRef}
          src={imageSrc}
          alt={altText}
          onLoad={handleImageLoad}
          onError={handleImageError}
          className={`image-reveal absolute top-0 left-0 z-10 w-full h-full object-fill rounded-[15px] shadow-lg ring-1 ring-gray-500/40 ${
            isLoaded ? "image-reveal-loaded" : "image-reveal-loading"
          }`}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
        />
        {showTooltip && captionText && (
          <div className="absolute top-2 left-2 z-10 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-md">
            {captionText}
          </div>
        )}
      </div>
      {descriptionText && (
        <div className="mt-3 text-center text-sm font-semibold text-white">
          {descriptionText}
        </div>
      )}
    </figure>
  );
}
