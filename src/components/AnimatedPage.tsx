import React, { useRef, useEffect, useCallback, useState } from "react";
import { motion, useMotionValue, animate, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface AnimatedPageProps {
  children: React.ReactNode;
}

const pageVariants = {
  initial: {
    opacity: 0,
    x: 20,
  },
  animate: {
    opacity: 1,
    x: 0,
  },
  exit: {
    opacity: 0,
    x: -20,
  },
};

const pageTransition = {
  type: "spring",
  stiffness: 400,
  damping: 35,
  mass: 0.5,
  duration: 0.25,
};

export const AnimatedPage: React.FC<AnimatedPageProps> = ({ children }) => {
  const navigate = useNavigate();
  const x = useMotionValue(0);
  const [isSwipeBack, setIsSwipeBack] = useState(false);
  const [canSwipeBack, setCanSwipeBack] = useState(false);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const edgeWidth = 35;
  const threshold = 100;

  useEffect(() => {
    setCanSwipeBack(window.history.length > 1);
  }, []);

  const shadowOpacity = useTransform(x, [0, 150], [0, 0.3]);
  const prevPageScale = useTransform(x, [0, 150], [0.95, 1]);
  const prevPageX = useTransform(x, [0, 150], [-50, 0]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    const touch = e.touches[0];
    startX.current = touch.clientX;
    startY.current = touch.clientY;
    
    if (startX.current < edgeWidth && window.history.length > 1) {
      isDragging.current = true;
      setIsSwipeBack(true);
    }
  }, []);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging.current) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - startX.current;
    const deltaY = touch.clientY - startY.current;
    
    if (Math.abs(deltaY) > Math.abs(deltaX) * 0.6) {
      isDragging.current = false;
      setIsSwipeBack(false);
      return;
    }
    
    if (deltaX > 0) {
      e.preventDefault();
      const dragDistance = Math.min(deltaX * 0.7, window.innerWidth * 0.6);
      x.set(dragDistance);
    }
  }, [x]);

  const handleTouchEnd = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    
    const currentX = x.get();
    
    if (currentX > threshold) {
      animate(x, window.innerWidth, {
        duration: 0.25,
        ease: "outQuad",
        onComplete: () => {
          navigate(-1);
        },
      });
    } else {
      animate(x, 0, {
        duration: 0.35,
        ease: "outElastic(1, 0.7)",
        onComplete: () => {
          setIsSwipeBack(false);
        },
      });
    }
  }, [navigate, x]);

  useEffect(() => {
    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: false });
    document.addEventListener("touchend", handleTouchEnd);

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchMove, handleTouchEnd]);

  return (
    <>
      {isSwipeBack && canSwipeBack && (
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "#000",
            opacity: shadowOpacity,
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
      )}
      
      {isSwipeBack && canSwipeBack && (
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "#f5f5f5",
            x: prevPageX,
            scale: prevPageScale,
            pointerEvents: "none",
            zIndex: 0,
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center", 
            height: "100%",
            color: "#9ca3af"
          }}>
            <i className="ion-ios-arrow-back" style={{ fontSize: "2rem" }}></i>
          </div>
        </motion.div>
      )}
      
      <motion.div
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        transition={pageTransition}
        className="animated-page"
        style={{ 
          x: isSwipeBack ? x : 0,
          width: "100%", 
          minHeight: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "auto",
          WebkitOverflowScrolling: "touch",
          background: "#fff",
          zIndex: isSwipeBack ? 2 : "auto",
          boxShadow: isSwipeBack ? "-10px 0 40px rgba(0,0,0,0.2)" : "none",
        }}
      >
        {children}
      </motion.div>
    </>
  );
};

export { pageVariants, pageTransition };

