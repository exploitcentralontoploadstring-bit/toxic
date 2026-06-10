import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const KineticTitle = ({ text, className = "" }) => {
  const containerRef = useRef(null);
  const charsRef = useRef([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      const dx = mousePos.current.x - lastMousePos.current.x;
      const dy = mousePos.current.y - lastMousePos.current.y;

      velocity.current = {
        x: Math.abs(dx) * 0.1,
        y: Math.abs(dy) * 0.1
      };

      lastMousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);

    const ticker = (time) => {
      // Decay velocity
      velocity.current.x *= 0.95;
      velocity.current.y *= 0.95;

      const totalVelocity = Math.sqrt(velocity.current.x ** 2 + velocity.current.y ** 2);

      charsRef.current.forEach((char, index) => {
        if (!char) return;

        // Calculate kinetic distortion
        const letterSpacing = totalVelocity * 2;
        const skew = velocity.current.x * 2;
        const scaleY = 1 + velocity.current.y * 0.05;
        const fontWeight = 400 + Math.min(500, totalVelocity * 10);

        gsap.to(char, {
          letterSpacing: `${letterSpacing}px`,
          skewX: skew,
          scaleY: scaleY,
          fontWeight: fontWeight,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto"
        });
      });
    };

    gsap.ticker.add(ticker);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.ticker.remove(ticker);
    };
  }, []);

  const chars = text.split("");

  return (
    <h1
      ref={containerRef}
      className={`font-mono text-[8vw] leading-none uppercase select-none flex overflow-hidden ${className}`}
      style={{ color: '#F5F5F5' }}
    >
      {chars.map((char, i) => (
        <span
          key={i}
          ref={el => charsRef.current[i] = el}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </h1>
  );
};

export default KineticTitle;
