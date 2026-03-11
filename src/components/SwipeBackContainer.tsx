import React, { useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface SwipeBackContainerProps {
  children: React.ReactNode;
  canGoBack?: boolean;
}

export const SwipeBackContainer: React.FC<SwipeBackContainerProps> = ({ 
  children, 
  canGoBack = true 
}) => {
  const navigate = useNavigate();
  const x = useMotionValue(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const edgeWidth = 35;
  const threshold = 120;

  const opacity = useTransform(x, [0, 300], [1, 0.7]);
  const shadowOpacity = useTransform(x, [0, 300], [0, 0.2]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (!canGoBack) return;
    
    const touch = e.touches[0];
    startX.current = touch.clientX;
    startY.current = touch.clientY;
    
    if (startX.current < edgeWidth) {
      isDragging.current = true;
      document.body.style.touchAction = "none";
    }
  }, [canGoBack]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging.current) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - startX.current;
    const deltaY = touch.clientY - startY.current;
    
    if (Math.abs(deltaY) > Math.abs(deltaX) * 0.6) {
      isDragging.current = false;
      return;
    }
    
    if (deltaX > 0) {
      e.preventDefault();
      const dragDistance = Math.min(deltaX * 0.7, window.innerWidth * 0.5);
      x.set(dragDistance);
    }
  }, [x]);

  const handleTouchEnd = useCallback(() => {
    if (!isDragging.current) return;
    
    document.body.style.touchAction = "";
    isDragging.current = false;
    
    const currentX = x.get();
    
    if (currentX > threshold) {
      animate(x, window.innerWidth, {
        duration: 0.2,
        ease: "outQuad",
        onComplete: () => {
          navigate(-1);
        },
      });
    } else {
      animate(x, 0, {
        duration: 0.3,
        ease: "outElastic(1, 0.8)",
      });
    }
  }, [navigate, x]);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    if (!canGoBack || e.button !== 0) return;
    
    startX.current = e.clientX;
    startY.current = e.clientY;
    
    if (startX.current < edgeWidth) {
      isDragging.current = true;
      document.body.style.cursor = "grabbing";
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("mouseleave", handleMouseUp);
    }
  }, [canGoBack]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current) return;
    
    const deltaX = e.clientX - startX.current;
    const deltaY = e.clientY - startY.current;
    
    if (Math.abs(deltaY) > Math.abs(deltaX) * 0.6) {
      isDragging.current = false;
      return;
    }
    
    if (deltaX > 0) {
      const dragDistance = Math.min(deltaX * 0.7, window.innerWidth * 0.5);
      x.set(dragDistance);
    }
  }, [x]);

  const handleMouseUp = useCallback(() => {
    document.body.style.cursor = "";
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
    document.removeEventListener("mouseleave", handleMouseUp);
    
    if (!isDragging.current) return;
    isDragging.current = false;
    
    const currentX = x.get();
    
    if (currentX > threshold) {
      animate(x, window.innerWidth, {
        duration: 0.2,
        ease: "outQuad",
        onComplete: () => {
          navigate(-1);
        },
      });
    } else {
      animate(x, 0, {
        duration: 0.3,
        ease: "outElastic(1, 0.8)",
      });
    }
  }, [navigate, x]);

  useEffect(() => {
    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseUp);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd, handleMouseDown]);

  return (
    <motion.div
      style={{
        x,
        opacity,
        width: "100%",
        minHeight: "100%",
        position: "relative",
        background: "#fff",
      }}
    >
      <div
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          width: x.get() > 0 ? "100%" : "0",
          background: `rgba(0, 0, 0, ${shadowOpacity.get()})`,
          pointerEvents: "none",
          zIndex: -1,
          transform: "translateX(-100%)",
        }}
      />
      
      {canGoBack && (
        <div
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            width: edgeWidth,
            zIndex: 1,
            cursor: "grab",
          }}
        />
      )}
      
      {children}
    </motion.div>
  );
};
