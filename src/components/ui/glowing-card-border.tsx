"use client"
import { type ReactNode } from "react"

export function GlowingCardBorder({ children }: { children: ReactNode }) {
  return (
    <>
      <style jsx>{`
        @property --hue {
          syntax: "<number>";
          inherits: true;
          initial-value: 0;
        }
        @property --rotate {
          syntax: "<number>";
          inherits: true;
          initial-value: 0;
        }
        @property --bg-y {
          syntax: "<number>";
          inherits: true;
          initial-value: 0;
        }
        @property --bg-x {
          syntax: "<number>";
          inherits: true;
          initial-value: 0;
        }
        @property --glow-translate-y {
          syntax: "<number>";
          inherits: true;
          initial-value: 0;
        }
        @property --glow-opacity {
          syntax: "<number>";
          inherits: true;
          initial-value: 0;
        }
        @property --glow-blur {
          syntax: "<number>";
          inherits: true;
          initial-value: 0;
        }
        @property --glow-scale {
          syntax: "<number>";
          inherits: true;
          initial-value: 1.5;
        }
        @property --glow-radius {
          syntax: "<number>";
          inherits: true;
          initial-value: 100;
        }

        .gcb-container {
          --hue-speed: 1;
          --animation-speed: 4s;
          --glow-scale: 1.5;
          --scale-factor: 1;
          --glow-blur: 5;
          --glow-opacity: 0.85;
          --glow-radius: 100;
          --glow-rotate-unit: 1deg;
          --border-width: 2px;
          --card-radius: 12px;
          --bg-size: 1;
          --rotate: 0;
          --hue: 0;
          --bg-x: 0;
          --bg-y: 0;
          --glow-translate-y: 0;

          position: relative;
          width: 100%;
          border-radius: var(--card-radius);
        }

        /* Rotating glow orb — orbits the card perimeter */
        .gcb-orb {
          display: block;
          position: absolute;
          width: 180px;
          height: 180px;
          top: 50%;
          left: 50%;
          margin-top: -90px;
          margin-left: -90px;
          animation: gcb-rotate var(--animation-speed) linear infinite;
          transform: rotateZ(calc(var(--rotate) * var(--glow-rotate-unit)));
          transform-origin: center;
          border-radius: calc(var(--glow-radius) * 1px);
          pointer-events: none;
          z-index: 1;
        }

        .gcb-orb:after {
          content: "";
          display: block;
          position: absolute;
          z-index: -1;
          filter: blur(calc(var(--glow-blur) * 10px));
          width: 130%;
          height: 130%;
          left: -15%;
          top: -15%;
          background: hsl(calc(var(--hue) * var(--hue-speed) * 1deg) 100% 60%);
          border-radius: calc(var(--glow-radius) * 1px);
          animation: gcb-hue var(--animation-speed) linear infinite;
          transform: scaleY(calc(var(--glow-scale) * var(--scale-factor) / 1.1))
                     scaleX(calc(var(--glow-scale) * var(--scale-factor) * 1.2))
                     translateY(calc(var(--glow-translate-y) * 1%));
          opacity: var(--glow-opacity);
        }

        /* Card inner — sits above the orb, clips its own background */
        .gcb-inner {
          position: relative;
          background: #0d0d0d;
          border-radius: var(--card-radius);
          width: 100%;
          z-index: 2;
        }

        /* Animated color border via radial gradient that peeks through inset */
        .gcb-inner:before {
          content: "";
          display: block;
          position: absolute;
          width: calc(100% + var(--border-width) * 2);
          height: calc(100% + var(--border-width) * 2);
          top: calc(-1 * var(--border-width));
          left: calc(-1 * var(--border-width));
          border-radius: calc(var(--card-radius) + var(--border-width));
          z-index: -1;
          background: hsl(0deg 0% 8%) radial-gradient(
            40% 40% at calc(var(--bg-x) * 1%) calc(var(--bg-y) * 1%),
            hsl(calc(var(--hue) * var(--hue-speed) * 1deg) 100% 75%) 0%,
            hsl(calc(var(--hue) * var(--hue-speed) * 1deg) 100% 55%) 35%,
            transparent 70%
          );
          animation: gcb-hue var(--animation-speed) linear infinite,
                     gcb-rotate-bg var(--animation-speed) linear infinite;
        }

        @keyframes gcb-rotate {
          from {
            --rotate: -70;
            --glow-translate-y: -65;
          }
          to {
            --rotate: calc(360 - 70);
            --glow-translate-y: -65;
          }
        }

        @keyframes gcb-hue {
          0%   { --hue: 0; }
          100% { --hue: 360; }
        }

        @keyframes gcb-rotate-bg {
          0%   { --bg-x: 0;   --bg-y: 0;   }
          25%  { --bg-x: 100; --bg-y: 0;   }
          50%  { --bg-x: 100; --bg-y: 100; }
          75%  { --bg-x: 0;   --bg-y: 100; }
          100% { --bg-x: 0;   --bg-y: 0;   }
        }
      `}</style>

      <div className="gcb-container">
        <span className="gcb-orb" />
        <div className="gcb-inner">{children}</div>
      </div>
    </>
  )
}
