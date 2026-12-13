/**
 * Ambient Interactive Constellation Background
 * Respects prefers-reduced-motion and adapts dynamically to theme & accent tokens.
 */
(function () {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) {
    canvas.style.display = "none";
    return;
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;

  const pointer = { x: -9999, y: -9999, active: false };

  function getThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    const accentRgb = styles.getPropertyValue("--accent-rgb").trim() || "230, 184, 122";
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return {
      node: isLight ? `rgba(${accentRgb}, 0.42)` : `rgba(${accentRgb}, 0.55)`,
      line: isLight ? `rgba(${accentRgb}, 0.14)` : `rgba(${accentRgb}, 0.18)`,
      pointerLine: `rgba(${accentRgb}, 0.34)`,
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(54, Math.max(22, Math.floor((width * height) / 28000)));
    particles = Array.from({ length: targetCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: 1.2 + Math.random() * 1.4,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    const colors = getThemeColors();
    const linkDist = 145;
    const pointerDist = 180;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < pointerDist && dist > 1) {
          p.x -= (dx / dist) * 0.18;
          p.y -= (dy / dist) * 0.18;
          ctx.beginPath();
          ctx.strokeStyle = colors.pointerLine;
          ctx.lineWidth = (1 - dist / pointerDist) * 1.1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < linkDist) {
          ctx.beginPath();
          ctx.strokeStyle = colors.line;
          ctx.globalAlpha = 1 - dist / linkDist;
          ctx.lineWidth = 0.85;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }

      ctx.beginPath();
      ctx.fillStyle = colors.node;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(step);
  }

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true }
  );
  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(step);
    }
  });

  resize();
  rafId = requestAnimationFrame(step);
})();
