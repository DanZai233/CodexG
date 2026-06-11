import { useEffect, useRef } from "react";

export function ParticleBackground({ intensity = 1 }: { intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Let's have two kinds of particles: rising stars, and holy golden light columns!
    const particles: { 
      x: number; 
      y: number; 
      vx: number; 
      vy: number; 
      size: number; 
      alpha: number; 
      life: number; 
      maxLife: number; 
      color: string; 
      type: "star" | "ray" 
    }[] = [];

    // Holy gold, pristine white, celestial light cyan/blue
    const colors = ["rgba(255,223,128,0.7)", "rgba(255,255,255,0.8)", "rgba(128,240,255,0.7)", "rgba(255,215,0,0.6)"];

    const update = () => {
      // Clear with absolute transparency so our gorgeous, bright and holy CSS gradients shine
      ctx.clearRect(0, 0, width, height);

      // Add stars
      const spawnRate = Math.floor(2 * intensity);
      for (let i = 0; i < spawnRate; i++) {
        const type = Math.random() > 0.3 ? "star" : "ray";
        particles.push({
          x: Math.random() * width,
          y: height + 10,
          vx: (Math.random() - 0.5) * 1.5 * intensity,
          vy: -Math.random() * 2 * intensity - 0.8,
          size: type === "ray" ? Math.random() * 4 + 2 : Math.random() * 2.5 + 1.2,
          alpha: 1,
          life: 0,
          maxLife: Math.random() * 150 + 100,
          color: colors[Math.floor(Math.random() * colors.length)],
          type
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        p.alpha = 1 - p.life / p.maxLife;

        if (p.life >= p.maxLife || p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        
        if (p.type === "ray") {
          // Render a celestial golden vertical light ray
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y + Math.random() * 40 + 20);
          ctx.stroke();
        } else {
          // Render a sparkly holy star
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        
        // Soft divine light glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(update);
    };

    let animationId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
