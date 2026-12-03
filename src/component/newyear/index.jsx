import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./css/style.css";

const HEADER_BULBS = 14;
const FOOTER_BULBS = 16;

function Garland({ className, count }) {
    return (
        <div className={className} aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
                <span
                    key={i}
                    className={`ny-bulb ny-bulb--${i % 4}`}
                    style={{ animationDelay: `${(i % 7) * 0.32}s` }}
                >
                    <i />
                </span>
            ))}
        </div>
    );
}

function makeFlakes(width, height, count) {
    return Array.from({ length: count }, () => {
        const flake = Math.random() < 0.72;
        return {
            x: Math.random() * width,
            y: Math.random() * height,
            r: flake ? Math.random() * 4.5 + 7 : Math.random() * 1.8 + 2.4,
            s: Math.random() * 0.45 + 0.32,
            o: Math.random() * 0.22 + 0.5,
            drift: Math.random() * 0.4 + 0.15,
            phase: Math.random() * Math.PI * 2,
            spin: Math.random() * 0.004 + 0.001,
            kind: flake ? "flake" : "dot",
        };
    });
}

function flakePath(ctx, r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
        const a = (Math.PI / 3) * i;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        const bx = Math.cos(a) * r * 0.62;
        const by = Math.sin(a) * r * 0.62;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a + 0.9) * r * 0.28, by + Math.sin(a + 0.9) * r * 0.28);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a - 0.9) * r * 0.28, by + Math.sin(a - 0.9) * r * 0.28);
    }
}

function drawFlake(ctx, x, y, r, o, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.lineCap = "round";
    flakePath(ctx, r);
    ctx.strokeStyle = `rgba(70, 90, 110, ${o * 0.4})`;
    ctx.lineWidth = Math.max(1.5, r * 0.34);
    ctx.stroke();
    flakePath(ctx, r);
    ctx.strokeStyle = `rgba(255,255,255,${o})`;
    ctx.lineWidth = Math.max(0.7, r * 0.16);
    ctx.stroke();
    ctx.restore();
}

export default function NewYearDecor() {
    const canvasRef = useRef(null);
    const [headerSlot, setHeaderSlot] = useState(null);
    const [footerSlot, setFooterSlot] = useState(null);

    useEffect(() => {
        document.documentElement.classList.add("ny-theme");
        setHeaderSlot(document.querySelector(".header .container"));
        setFooterSlot(document.querySelector(".footer"));
        return () => {
            document.documentElement.classList.remove("ny-theme");
        };
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const ctx = canvas.getContext("2d");
        let raf = 0;
        let running = true;
        const flakes = [];

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(window.innerWidth * dpr);
            canvas.height = Math.floor(window.innerHeight * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const paint = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            ctx.clearRect(0, 0, w, h);
            flakes.forEach((f) => {
                if (f.kind === "flake") {
                    drawFlake(ctx, f.x, f.y, f.r, Math.min(f.o, 0.78), f.phase);
                } else {
                    ctx.beginPath();
                    ctx.fillStyle = `rgba(60, 80, 100, ${f.o * 0.28})`;
                    ctx.arc(f.x, f.y + 0.8, f.r + 0.8, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.fillStyle = `rgba(255,255,255,${f.o})`;
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fill();
                }
            });
        };

        const tick = () => {
            if (!running) return;
            const w = window.innerWidth;
            const h = window.innerHeight;
            flakes.forEach((f) => {
                f.phase += f.spin;
                f.y += f.s;
                f.x += Math.sin(f.phase) * f.drift;
                if (f.y > h + 24) {
                    f.y = -24;
                    f.x = Math.random() * w;
                }
                if (f.x > w + 24) f.x = -24;
                if (f.x < -24) f.x = w + 24;
            });
            paint();
            raf = requestAnimationFrame(tick);
        };

        resize();
        flakes.push(
            ...makeFlakes(
                window.innerWidth,
                window.innerHeight,
                window.innerWidth < 768 ? 16 : 28,
            ),
        );

        if (reduce) {
            paint();
        } else {
            tick();
        }

        const onResize = () => resize();
        const onVis = () => {
            if (reduce) return;
            if (document.hidden) {
                running = false;
                cancelAnimationFrame(raf);
            } else if (!running) {
                running = true;
                tick();
            }
        };

        window.addEventListener("resize", onResize);
        document.addEventListener("visibilitychange", onVis);
        return () => {
            running = false;
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", onResize);
            document.removeEventListener("visibilitychange", onVis);
        };
    }, []);

    return (
        <div className="ny" aria-hidden="true">
            <canvas ref={canvasRef} className="ny-snow" />
            {headerSlot
                ? createPortal(
                    <Garland className="ny-garland" count={HEADER_BULBS} />,
                    headerSlot,
                )
                : null}
            {footerSlot
                ? createPortal(
                    <Garland className="ny-garland ny-garland--footer" count={FOOTER_BULBS} />,
                    footerSlot,
                )
                : null}
        </div>
    );
}
