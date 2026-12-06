import { motion, useMotionValue } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

interface HorizontalCarouselProps {
  children: React.ReactNode[];
  autoPlaySpeed?: number; // Pixels per frame
}

const HorizontalCarousel: React.FC<HorizontalCarouselProps> = ({
  children,
  autoPlaySpeed = 0.5,
}) => {
  const [contentWidth, setContentWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Duplicate children for infinite scroll
  const duplicatedChildren = [...children, ...children];

  useEffect(() => {
    const calculateWidth = () => {
      if (containerRef.current) {
        // We only care about the width of the original children set
        // Since we duplicated them, the total scrollWidth is 2x.
        // We want the width of the first half.
        setContentWidth(containerRef.current.scrollWidth / 2);
      }
    };

    calculateWidth();
    // Add a small delay to ensure rendering is complete
    const timer = setTimeout(calculateWidth, 100);
    
    window.addEventListener("resize", calculateWidth);
    return () => {
      window.removeEventListener("resize", calculateWidth);
      clearTimeout(timer);
    };
  }, [children]);

  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      if (!isHovered && !isDragging && contentWidth > 0) {
        let currentX = x.get();
        currentX -= autoPlaySpeed;

        // Reset to 0 when we've scrolled the entire first set
        if (currentX <= -contentWidth) {
          currentX = 0;
        }
        x.set(currentX);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered, isDragging, contentWidth, autoPlaySpeed, x]);

  return (
    <div className="relative overflow-hidden w-full cursor-grab active:cursor-grabbing">
      <motion.div
        ref={containerRef}
        drag="x"
        // Constraints are a bit tricky with infinite. 
        // We allow dragging within the duplicated set.
        dragConstraints={{ right: 0, left: -contentWidth }}
        style={{ x }}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex gap-8 px-4 w-max"
      >
        {duplicatedChildren.map((child, index) => (
          <div key={index} className="flex-shrink-0">
            {child}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default HorizontalCarousel;
