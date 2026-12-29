import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'normal' | 'hover' | 'click' | 'text';

export const CursorFollower: React.FC = () => {
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const outerPos = useRef({ x: -100, y: -100 });
  const innerPos = useRef({ x: -100, y: -100 });

  const outerScale = useRef(1);
  const innerScale = useRef(1);

  const isMouseDown = useRef(false);
  const isHoveringInteractive = useRef(false);
  const isTextTarget = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateDeviceSupport = () => {
      setIsDesktopPointer(mediaQuery.matches);
    };
    updateDeviceSupport();
    mediaQuery.addEventListener('change', updateDeviceSupport);
    return () => mediaQuery.removeEventListener('change', updateDeviceSupport);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer) {
      document.body.style.cursor = '';
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.style.cursor = 'none';
    document.body.classList.add('custom-cursor-active');

    const isInteractiveElement = (el: Element | null): boolean => {
      if (!el) return false;
      return Boolean(
        el.closest(
          'a, button, [role="button"], input[type="checkbox"], input[type="radio"], select, label, nav, [data-cursor-card="true"]'
        )
      );
    };

    const isTextElement = (el: Element | null): boolean => {
      if (!el) return false;
      const tag = el.tagName.toLowerCase();
      if (tag === 'textarea') return true;
      if (tag === 'input') {
        const type = (el as HTMLInputElement).type;
        return ['text', 'email', 'tel', 'number', 'search', 'password', 'url'].includes(type);
      }
      if ((el as HTMLElement).isContentEditable) return true;
      const selection = window.getSelection();
      if (selection && selection.toString().length > 0) return true;
      return false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);

      const target = e.target as Element | null;
      isTextTarget.current = isTextElement(target);
      isHoveringInteractive.current = !isTextTarget.current && isInteractiveElement(target);
    };

    const handleMouseDown = () => {
      isMouseDown.current = true;
    };

    const handleMouseUp = () => {
      isMouseDown.current = false;
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    let rafId: number;

    const render = () => {
      // Linear interpolation (lerp)
      // Outer ring follow speed = 0.12
      outerPos.current.x += (mousePos.current.x - outerPos.current.x) * 0.12;
      outerPos.current.y += (mousePos.current.y - outerPos.current.y) * 0.12;

      // Inner dot follow speed = 0.85
      innerPos.current.x += (mousePos.current.x - innerPos.current.x) * 0.85;
      innerPos.current.y += (mousePos.current.y - innerPos.current.y) * 0.85;

      // Determine exact target scales per specification:
      // Normal: Outer 1 (40px), Inner 1 (8px)
      // Hover (links/buttons/cards/nav): Outer 0.55 (22px), Inner 0.7 (5.6px)
      // Click (mousedown): Outer 0.75 (30px), Inner 0.5 (4px)
      // Text Selection: Outer 0.55 (22px), Inner 0.7 (5.6px)
      let mode: CursorMode = 'normal';
      if (isMouseDown.current) {
        mode = 'click';
      } else if (isTextTarget.current) {
        mode = 'text';
      } else if (isHoveringInteractive.current) {
        mode = 'hover';
      }

      const targetOuterScale =
        mode === 'click' ? 0.75 : mode === 'hover' || mode === 'text' ? 0.55 : 1;
      const targetInnerScale =
        mode === 'click' ? 0.5 : mode === 'hover' || mode === 'text' ? 0.7 : 1;

      outerScale.current += (targetOuterScale - outerScale.current) * 0.22;
      innerScale.current += (targetInnerScale - innerScale.current) * 0.3;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${outerPos.current.x - 20}px, ${
          outerPos.current.y - 20
        }px, 0) scale(${outerScale.current.toFixed(4)})`;
      }

      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${innerPos.current.x - 4}px, ${
          innerPos.current.y - 4
        }px, 0) scale(${innerScale.current.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.cursor = '';
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isDesktopPointer, isVisible]);

  if (!isDesktopPointer) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Outer Ring: 40px x 40px, 2px border */}
      <div
        ref={outerRef}
        style={{
          width: 40,
          height: 40,
          borderWidth: 2,
        }}
        className="fixed top-0 left-0 rounded-full border-[#0A2240]/75 bg-[#F47B20]/10 backdrop-blur-[1px] will-change-transform"
      />

      {/* Inner Dot: 8px x 8px, radial gradient */}
      <div
        ref={innerRef}
        style={{
          width: 8,
          height: 8,
          background: 'radial-gradient(circle, #F47B20 0%, #0A2240 100%)',
        }}
        className="fixed top-0 left-0 rounded-full shadow-xs will-change-transform"
      />
    </div>
  );
};
