import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

interface UseSwipeBackOptions {
  enabled?: boolean;
  threshold?: number;
  edgeWidth?: number;
}

export const useSwipeBack = (options: UseSwipeBackOptions = {}) => {
  const { enabled = true, threshold = 100, edgeWidth = 30 } = options;
  const navigate = useNavigate();
  const startX = useRef(0);
  const startY = useRef(0);
  const currentX = useRef(0);
  const isSwipe = useRef(false);
  const canGoBack = useRef(false);

  useEffect(() => {
    if (!enabled) return;

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      startX.current = touch.clientX;
      startY.current = touch.clientY;
      currentX.current = touch.clientX;
      
      canGoBack.current = window.history.length > 1;
      
      if (startX.current < edgeWidth && canGoBack.current) {
        isSwipe.current = true;
        document.body.style.cursor = "grabbing";
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isSwipe.current) return;
      
      const touch = e.touches[0];
      currentX.current = touch.clientX;
      
      const deltaX = currentX.current - startX.current;
      const deltaY = Math.abs(touch.clientY - startY.current);
      
      if (deltaY > Math.abs(deltaX) * 0.5) {
        isSwipe.current = false;
        return;
      }
      
      if (deltaX > 0) {
        e.preventDefault();
      }
    };

    const handleTouchEnd = () => {
      if (!isSwipe.current) return;
      
      document.body.style.cursor = "";
      
      const deltaX = currentX.current - startX.current;
      
      if (deltaX > threshold && canGoBack.current) {
        navigate(-1);
      }
      
      isSwipe.current = false;
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      
      startX.current = e.clientX;
      startY.current = e.clientY;
      currentX.current = e.clientX;
      
      canGoBack.current = window.history.length > 1;
      
      if (startX.current < edgeWidth && canGoBack.current) {
        isSwipe.current = true;
        document.body.style.cursor = "grabbing";
        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isSwipe.current) return;
      
      currentX.current = e.clientX;
      const deltaX = currentX.current - startX.current;
      const deltaY = Math.abs(e.clientY - startY.current);
      
      if (deltaY > Math.abs(deltaX) * 0.5) {
        isSwipe.current = false;
        return;
      }
      
      if (deltaX > 0) {
        e.preventDefault();
      }
    };

    const handleMouseUp = () => {
      if (!isSwipe.current) return;
      
      document.body.style.cursor = "";
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      
      const deltaX = currentX.current - startX.current;
      
      if (deltaX > threshold && canGoBack.current) {
        navigate(-1);
      }
      
      isSwipe.current = false;
    };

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
    };
  }, [enabled, threshold, edgeWidth, navigate]);

  return { isSwiping: isSwipe.current };
};
