import React, { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface SwipeBackProps {
  children: React.ReactNode;
  enabled?: boolean;
}

export const SwipeBack: React.FC<SwipeBackProps> = ({ children, enabled = true }) => {
  const navigate = useNavigate();
  const x = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const canSwipe = useRef(false);
  const edgeWidth = 30;
  const threshold = 100;

  const opacity = useTransform(x, [0, 200], [1, 0.8]);
  const scale = useTransform(x, [0, 200], [1, 0.95]);
  const shadowOpacity = useTransform(x, [0, 200], [0, 0.3]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (!enabled) return;
    
    const touch = e.touches[0];
    startX.current = touch.clientX;
    
    if (startX.current < edgeWidth && window.history.length > 1) {
      canSwipe.current = true;
      setIsDragging(true);
    }
  }, [enabled]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!canSwipe.current || !isDragging) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - startX.current;
    
    if (deltaX > 0) {
      x.set(Math.min(deltaX * 0.8, window.innerWidth * 0.6));
    }
  }, [isDragging, x]);

  const handleTouchEnd = useCallback(() => {
    if (!canSwipe.current) return;
    
    const currentX = x.get();
    
    if (currentX > threshold) {
      animate(x, window.innerWidth, {
        duration: 0.2,
        ease: "outQuad",
        onComplete: () => {
          navigate(-1);
          setTimeout(() => x.set(0), 100);
        },
      });
    } else {
      animate(x, 0, {
        duration: 0.25,
        ease: "outQuad",
      });
    }
    
    canSwipe.current = false;
    setIsDragging(false);
  }, [navigate, x]);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    if (!enabled || e.button !== 0) return;
    
    startX.current = e.clientX;
    
    if (startX.current < edgeWidth && window.history.length > 1) {
      canSwipe.current = true;
      setIsDragging(true);
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
  }, [enabled]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!canSwipe.current || !isDragging) return;
    
    const deltaX = e.clientX - startX.current;
    
    if (deltaX > 0) {
      x.set(Math.min(deltaX * 0.8, window.innerWidth * 0.6));
    }
  }, [isDragging, x]);

  const handleMouseUp = useCallback(() => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
    
    if (!canSwipe.current) return;
    
    const currentX = x.get();
    
    if (currentX > threshold) {
      animate(x, window.innerWidth, {
        duration: 0.2,
        ease: "outQuad",
        onComplete: () => {
          navigate(-1);
          setTimeout(() => x.set(0), 100);
        },
      });
    } else {
      animate(x, 0, {
        duration: 0.25,
        ease: "outQuad",
      });
    }
    
    canSwipe.current = false;
    setIsDragging(false);
  }, [navigate, x]);

  useEffect(() => {
    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("touchend", handleTouchEnd);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd, handleMouseDown, handleMouseMove, handleMouseUp]);

  return (
    <motion.div
      style={{
        x,
        opacity,
        scale,
        width: "100%",
        height: "100%",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "100%",
          background: `rgba(0, 0, 0, ${shadowOpacity.get()})`,
          pointerEvents: "none",
          zIndex: -1,
        }}
      />
      {children}
      
      {isDragging && (
        <div
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            width: "4px",
            background: "linear-gradient(to right, rgba(92, 184, 92, 0.5), transparent)",
            pointerEvents: "none",
            zIndex: 9999,
          }}
        />
      )}
    </motion.div>
  );
};
