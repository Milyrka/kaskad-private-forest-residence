"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CanvasSequenceProps {
  frames: HTMLImageElement[];
}

export default function CanvasSequence({ frames }: CanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ frameIndex: 0 });

  const drawFrame = (canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const cropBottom = ih * 0.08;
    const sourceHeight = ih - cropBottom;

    const scale = Math.max(cw / iw, ch / sourceHeight);
    const sw = iw * scale;
    const sh = sourceHeight * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);

    ctx.drawImage(
      img,
      0,
      0,
      iw,
      sourceHeight,
      sx,
      sy,
      sw,
      sh
    );
  };

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    const img = frames[stateRef.current.frameIndex];
    if (img) drawFrame(canvas, img);
  };

  useEffect(() => {
    if (!frames.length) return;

    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    const section = sectionRef.current;

    if (!canvas || !overlay || !section) return;

    resizeCanvas();
    drawFrame(canvas, frames[0]);

    const frameProxy = { index: 0 };

    const frameTl = gsap.to(frameProxy, {
      index: frames.length - 1,
      ease: "none",
      onUpdate: () => {
        const idx = Math.round(frameProxy.index);
        if (idx === stateRef.current.frameIndex) return;

        stateRef.current.frameIndex = idx;

        const img = frames[idx];
        if (img) drawFrame(canvas, img);
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
      },
    });

    const overlayTl = gsap.to(overlay, {
      opacity: 0,
      scale: 1.08,
      filter: "blur(10px)",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "20% top",
        scrub: 1,
      },
    });

    const onResize = () => {
      resizeCanvas();
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", onResize);

    return () => {
      frameTl.kill();
      overlayTl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      window.removeEventListener("resize", onResize);
    };
  }, [frames]);

  return (
    <div ref={sectionRef} className="scroll-section">
      <div className="canvas-wrapper">
        <canvas ref={canvasRef} />

        <div ref={overlayRef} className="hero-overlay">
          <h1 className="hero-title">Kaskad</h1>
          <div className="hero-rule" />
          <p className="hero-subtitle">Private Forest Residence</p>
        </div>
      </div>
    </div>
  );
}