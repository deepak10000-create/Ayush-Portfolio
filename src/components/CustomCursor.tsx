'use client';

import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    setOn(true);
    document.documentElement.classList.add('has-custom-cursor');

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let visible = false;
    let frame = 0;

    const paint = () => {
      const scale = hovering.current ? 1.7 : 1;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        dot.current.style.opacity = visible ? '1' : '0';
      }
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
        ring.current.style.opacity = visible ? '1' : '0';
        ring.current.style.background = hovering.current ? 'rgba(231, 177, 90, 0.14)' : 'transparent';
      }
    };

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      paint();
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      visible = true;
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const field = target.closest('input, textarea, select, [contenteditable="true"]');
      const interactive = target.closest('a, button, [data-cursor]');
      hovering.current = Boolean(interactive) && !field;
      document.documentElement.classList.toggle('cursor-over-field', Boolean(field));
    };

    const onLeave = () => {
      visible = false;
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor', 'cursor-over-field');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!on) return null;

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
};

export default CustomCursor;
