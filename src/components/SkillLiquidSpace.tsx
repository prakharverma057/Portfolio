import React, { useRef, useMemo, useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { technologies } from "../const/skills";

// Helper to generate even points on a sphere (Fibonacci sphere)
function getFibonacciSpherePoints(samples: number, radius: number = 1) {
  const points = [];
  const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2; // y goes from 1 to -1
    const r = Math.sqrt(1 - y * y); // radius at y
    const theta = phi * i; // golden angle increment
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    points.push({ x: x * radius, y: y * radius, z: z * radius });
  }
  return points;
}

// 3D Rotation matrices
function rotateX(point: { x: number; y: number; z: number }, angle: number) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: point.x,
    y: point.y * cos - point.z * sin,
    z: point.y * sin + point.z * cos,
  };
}

function rotateY(point: { x: number; y: number; z: number }, angle: number) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: point.x * cos + point.z * sin,
    y: point.y,
    z: -point.x * sin + point.z * cos,
  };
}

const FloatingNode = ({
  skill,
  base3D,
  rotationX,
  rotationY,
  containerRef,
}: {
  skill: (typeof technologies)[0];
  base3D: { x: number; y: number; z: number };
  rotationX: React.MutableRefObject<number>;
  rotationY: React.MutableRefObject<number>;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) => {
  const nodeRef = useRef<HTMLDivElement>(null);

  const x = useSpring(0, { stiffness: 100, damping: 20 });
  const y = useSpring(0, { stiffness: 100, damping: 20 });
  const scale = useSpring(1, { stiffness: 100, damping: 20 });
  const opacity = useSpring(0, { stiffness: 50, damping: 20 });
  const zIndex = useMotionValue(10);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let animationFrame: number;
    const timeout = setTimeout(() => opacity.set(1), 300);

    // Add floating offset for organic movement
    const floatSpeed = Math.random() * 0.5 + 0.5;
    const floatOffset = Math.random() * Math.PI * 2;

    const update = (time: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const radius = Math.min(rect.width, rect.height) * 0.35; // 35% of container
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Apply base sphere radius
      const point = {
        x: base3D.x * radius,
        y: base3D.y * radius,
        z: base3D.z * radius,
      };

      // Apply shared rotations
      let rotated = rotateX(point, rotationX.current);
      rotated = rotateY(rotated, rotationY.current);

      // Add organic breathing float
      rotated.y += Math.sin(time * 0.001 * floatSpeed + floatOffset) * 10;
      rotated.x += Math.cos(time * 0.001 * floatSpeed + floatOffset) * 5;

      // Project to 2D
      const perspective = 800;
      const zOffset = rotated.z + radius; // Move z to positive space
      // Scale factor based on Z depth depth (closer = bigger)
      const scaleFactor = perspective / (perspective - rotated.z);

      // Update animatable values
      x.set(centerX + rotated.x * scaleFactor);
      y.set(centerY + rotated.y * scaleFactor);

      // Scale and opacity based on depth and hover
      const depthScale = Math.max(0.3, scaleFactor);
      scale.set(isHovered ? depthScale * 1.3 : depthScale);

      // Fade out nodes in the back
      const depthOpacity = Math.max(0.1, (rotated.z + radius) / (radius * 2));
      opacity.set(isHovered ? 1 : depthOpacity * 0.8 + 0.2);

      // z-index based on depth
      zIndex.set(Math.floor(rotated.z) + 1000);

      animationFrame = requestAnimationFrame(update);
    };

    animationFrame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(timeout);
    };
  }, [isHovered]);

  return (
    <motion.div
      ref={nodeRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        x,
        y,
        scale,
        opacity,
        zIndex,
        translate: "-50% -50%",
      }}
      className="flex flex-col items-center gap-2 group cursor-pointer select-none"
    >
      <div
        className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 dark:bg-black/40 backdrop-blur-md border border-black/10 dark:border-white/10 flex items-center justify-center p-3 transition-colors duration-300"
        style={{
          boxShadow: isHovered
            ? `0 0 20px ${skill.accentColor}40, inset 0 0 10px ${skill.accentColor}20`
            : "0 4px 6px rgba(0,0,0,0.05)",
        }}
      >
        <img
          src={skill.logo}
          alt={skill.name}
          className="w-full h-full object-contain md:grayscale md:opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
        />
      </div>

      {/* Label always visible on mobile, only visible on hover to reduce clutter on desktop */}
      <div
        className={`absolute top-[calc(100%+0.5rem)] px-3 py-1.5 rounded-full bg-white/90 dark:bg-[#111111]/90 backdrop-blur-md border border-black/5 dark:border-white/10 shadow-lg transition-all duration-300 pointer-events-none transform -translate-x-1/2 left-1/2 opacity-100 translate-y-0 scale-100 md:opacity-0 md:-translate-y-2 md:scale-90 ${isHovered ? "md:opacity-100 md:translate-y-0 md:scale-100" : ""}`}
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-neutral-800 dark:text-neutral-200 whitespace-nowrap">
          {skill.name}
        </span>
      </div>
    </motion.div>
  );
};

const SkillLiquidSpace = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Shared rotation state
  const rotationX = useRef(0);
  const rotationY = useRef(0);
  const targetRotationX = useRef(0);
  const targetRotationY = useRef(0);
  const isDragging = useRef(false);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const autoRotateSpeed = 0.002;

  // Generate evenly spaced 3D points once
  const spherePoints = useMemo(
    () => getFibonacciSpherePoints(technologies.length),
    [],
  );

  useEffect(() => {
    let animationFrame: number;
    let lastTime = performance.now();

    const updateRotation = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!isDragging.current) {
        // Auto rotate slowly
        targetRotationY.current += autoRotateSpeed;
      }

      // Smoothly interpolate current rotation to target rotation
      rotationX.current += (targetRotationX.current - rotationX.current) * 0.05;
      rotationY.current += (targetRotationY.current - rotationY.current) * 0.05;

      animationFrame = requestAnimationFrame(updateRotation);
    };

    animationFrame = requestAnimationFrame(updateRotation);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      // Shift target rotation slightly based on hover position (parallax effect)
      targetRotationX.current = -ny * 0.5;
      targetRotationY.current += nx * 0.01;
      return;
    }

    const dx = e.clientX - lastMousePos.current.x;
    const dy = e.clientY - lastMousePos.current.y;
    lastMousePos.current = { x: e.clientX, y: e.clientY };

    targetRotationY.current += dx * 0.01;
    targetRotationX.current -= dy * 0.01;

    // Clamp X rotation to prevent flipping upside down
    targetRotationX.current = Math.max(
      -Math.PI / 2,
      Math.min(Math.PI / 2, targetRotationX.current),
    );
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onTouchStart={(e) => {
        // Fallback for strict mobile touch environments
        const touch = e.touches[0];
        isDragging.current = true;
        lastMousePos.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchMove={(e) => {
        if (!isDragging.current) return;
        const touch = e.touches[0];
        const dx = touch.clientX - lastMousePos.current.x;
        const dy = touch.clientY - lastMousePos.current.y;
        lastMousePos.current = { x: touch.clientX, y: touch.clientY };

        targetRotationY.current += dx * 0.01;
        targetRotationX.current -= dy * 0.01;

        targetRotationX.current = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, targetRotationX.current),
        );
      }}
      onTouchEnd={() => (isDragging.current = false)}
      className="relative w-full aspect-[4/3] md:aspect-square max-w-[650px] mx-auto overflow-visible cursor-grab active:cursor-grabbing touch-none z-[60]"
    >
      {/* Background ambient light */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="w-3/4 h-3/4 bg-indigo-500/10 dark:bg-indigo-400/5 rounded-full blur-[80px]"
        />
      </div>

      {/* Nodes */}
      <div className="relative z-10 w-full h-full">
        {technologies.map((skill, i) => (
          <FloatingNode
            key={`${skill.name}-${i}`}
            skill={skill}
            base3D={spherePoints[i]}
            rotationX={rotationX}
            rotationY={rotationY}
            containerRef={containerRef}
          />
        ))}
      </div>
    </div>
  );
};

export default SkillLiquidSpace;
