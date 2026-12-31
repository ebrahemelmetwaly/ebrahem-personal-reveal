import { useEffect, useRef, useState } from "react";
import profileFront from "../assets/profile-front.jpg";
import profileBack from "../assets/profile-back.jpg";
import { profile } from "../data/portfolioData.js";

const STAMP_LIFE = 1100;

export default function Hero() {
  const heroRef = useRef(null);
  const figureRef = useRef(null);
  const frontRef = useRef(null);
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const figure = figureRef.current;
    const front = frontRef.current;
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    if (!hero || !figure || !front || !canvas || !cursor) return undefined;

    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d");
    const buffer = document.createElement("canvas");
    const bctx = buffer.getContext("2d");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");

    let isCoarse = touchQuery.matches;
    setCoarse(isCoarse);
    const syncTouch = () => {
      isCoarse = touchQuery.matches;
      setCoarse(isCoarse);
    };
    touchQuery.addEventListener("change", syncTouch);

    const back = new Image();
    let backReady = false;
    let frontReady = false;
    back.onload = () => { backReady = true; };
    back.src = profileBack;
    const showFront = () => {
      frontReady = true;
      canvas.classList.add("ready");
    };
    if (front.complete && front.naturalWidth) showFront();
    else front.addEventListener("load", showFront);

    let width = 0;
    let height = 0;
    let dpr = 1;
    const resize = () => {
      const rect = figure.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = mask.width = buffer.width = Math.round(width * dpr);
      canvas.height = mask.height = buffer.height = Math.round(height * dpr);
    };
    resize();
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(figure);
    window.addEventListener("resize", resize);

    const stamps = [];
    let last = null;
    let lastMove = 0;

    const addStamp = (x, y, now) => {
      const base = Math.max(width, 260) * (isCoarse ? 0.15 : 0.12);
      const lobes = [];
      const count = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * base * 0.45;
        lobes.push({
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          r: base * (0.45 + Math.random() * 0.55),
        });
      }
      stamps.push({ x, y, t: now, lobes });
    };

    const pointerTo = (clientX, clientY, now) => {
      const rect = figure.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (last) {
        const distance = Math.hypot(x - last.x, y - last.y);
        const step = Math.max(width, 260) * 0.04;
        const count = Math.min(40, Math.floor(distance / step));
        for (let i = 1; i <= count; i += 1) {
          addStamp(last.x + ((x - last.x) * i) / count, last.y + ((y - last.y) * i) / count, now);
        }
      }
      addStamp(x, y, now);
      last = { x, y };
      lastMove = now;
    };

    const onPointerMove = (event) => {
      pointerTo(event.clientX, event.clientY, performance.now());
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      cursor.classList.add("on");
    };
    const onPointerLeave = () => {
      last = null;
      cursor.classList.remove("on");
    };
    const onPointerDown = (event) => pointerTo(event.clientX, event.clientY, performance.now());
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.8) cursor.classList.remove("on");
    };
    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    hero.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });

    let autoTime = 0;
    const autoWander = (now) => {
      if (now - lastMove < 2500) return;
      autoTime += 0.016;
      const x = width * (0.5 + Math.sin(autoTime * 1.3) * 0.28);
      const y = height * (0.32 + Math.sin(autoTime * 0.9 + 1) * 0.22);
      if (last && Math.hypot(x - last.x, y - last.y) > width * 0.02) {
        addStamp(x, y, now);
        last = { x, y };
      } else if (!last) {
        last = { x, y };
      }
    };

    const drawCover = (context, image) => {
      const imageRatio = image.naturalWidth / image.naturalHeight;
      const canvasRatio = canvas.width / canvas.height;
      let drawWidth;
      let drawHeight;
      if (imageRatio > canvasRatio) {
        drawHeight = canvas.height;
        drawWidth = drawHeight * imageRatio;
      } else {
        drawWidth = canvas.width;
        drawHeight = drawWidth / imageRatio;
      }
      context.drawImage(image, (canvas.width - drawWidth) / 2, canvas.height - drawHeight, drawWidth, drawHeight);
    };

    let frameId = 0;
    const frame = (now) => {
      if (isCoarse) autoWander(now);
      while (stamps.length && now - stamps[0].t > STAMP_LIFE) stamps.shift();

      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.clearRect(0, 0, width, height);
      mctx.fillStyle = "#000";
      for (const stamp of stamps) {
        const remaining = 1 - (now - stamp.t) / STAMP_LIFE;
        const scale = remaining < 0.75 ? remaining / 0.75 : 1;
        if (scale <= 0) continue;
        for (const lobe of stamp.lobes) {
          mctx.beginPath();
          mctx.arc(stamp.x + lobe.dx * scale, stamp.y + lobe.dy * scale, lobe.r * Math.pow(scale, 0.8), 0, Math.PI * 2);
          mctx.fill();
        }
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (frontReady) drawCover(ctx, front);
      if (stamps.length) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.drawImage(mask, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        if (backReady) {
          bctx.globalCompositeOperation = "source-over";
          bctx.clearRect(0, 0, buffer.width, buffer.height);
          bctx.drawImage(mask, 0, 0);
          bctx.globalCompositeOperation = "source-in";
          drawCover(bctx, back);
          ctx.drawImage(buffer, 0, 0);
        }
      }
      frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      hero.removeEventListener("pointerdown", onPointerDown);
      front.removeEventListener("load", showFront);
      touchQuery.removeEventListener("change", syncTouch);
      back.onload = null;
    };
  }, []);

  return (
    <>
      <section className="hero" id="home" ref={heroRef} aria-label="Move your cursor to reveal Ebrahem Elmetwaly in colour">
        <div className="marquees" aria-hidden="true">
          <div className="row ghost">
            {Array.from({ length: 4 }, (_, index) => <span key={index}>React Frontend UI</span>)}
          </div>
          <div className="row solid">
            {Array.from({ length: 4 }, (_, index) => <span key={index}>Ebrahem Elmetwaly</span>)}
          </div>
        </div>
        <div className="figure" ref={figureRef}>
          <img ref={frontRef} alt="Ebrahem Elmetwaly wearing a navy suit" src={profileFront} />
          <canvas ref={canvasRef} aria-hidden="true" />
        </div>
        <p className="hint"><i />{coarse ? "Drag to reveal" : "Move your cursor to reveal"}</p>
        <span className="tag">{profile.role}</span>
      </section>
      <div className="cursor" ref={cursorRef} aria-hidden="true" />
    </>
  );
}
