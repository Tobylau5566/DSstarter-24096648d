import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./IllustrationBlock.css";

export type IllustrationScene = "mountains" | "underwater" | "garden" | "sunset" | "abstract";
export type IllustrationTone = "sage" | "peach" | "blue" | "warm";

export interface IllustrationBlockProps extends HTMLAttributes<HTMLDivElement> {
  scene?: IllustrationScene;
  tone?: IllustrationTone;
  children?: ReactNode;
}

/* ── Simple shape primitives ── */
function Circle({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  return <circle cx={cx} cy={cy} r={r} fill={fill} />;
}

function Mountain({ points, fill }: { points: string; fill: string }) {
  return <polygon points={points} fill={fill} />;
}

function Wave({ d, fill }: { d: string; fill: string }) {
  return <path d={d} fill={fill} />;
}

function Tree({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <rect x={x - 2} y={y} width={4} height={12} fill="#8B7355" rx={1} />
      <polygon points={`${x},${y - 16} ${x - 10},${y + 2} ${x + 10},${y + 2}`} fill={color} />
      <polygon points={`${x},${y - 24} ${x - 7},${y - 8} ${x + 7},${y - 8}`} fill={color} opacity={0.85} />
    </g>
  );
}

function Fish({ x, y, size, fill }: { x: number; y: number; size: number; fill: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx={0} cy={0} rx={size} ry={size * 0.55} fill={fill} />
      <polygon points={`${size * 0.7},0 ${size * 1.2},${-size * 0.4} ${size * 1.2},${size * 0.4}`} fill={fill} opacity={0.8} />
      <circle cx={-size * 0.4} cy={-size * 0.1} r={size * 0.1} fill="#FFFFFF" />
    </g>
  );
}

function Plant({ x, y, h, color }: { x: number; y: number; h: number; color: string }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y - h} stroke={color} strokeWidth={2} strokeLinecap="round" />
      <ellipse cx={x - 6} cy={y - h * 0.5} rx={5} ry={3} fill={color} transform={`rotate(-30 ${x - 6} ${y - h * 0.5})`} />
      <ellipse cx={x + 6} cy={y - h * 0.7} rx={5} ry={3} fill={color} transform={`rotate(25 ${x + 6} ${y - h * 0.7})`} />
    </g>
  );
}

function House({ x, y, size, wallColor, roofColor }: { x: number; y: number; size: number; wallColor: string; roofColor: string }) {
  return (
    <g>
      <rect x={x} y={y} width={size} height={size * 0.8} fill={wallColor} rx={2} />
      <polygon points={`${x - 4},${y} ${x + size / 2},${y - size * 0.5} ${x + size + 4},${y}`} fill={roofColor} />
      <rect x={x + size * 0.35} y={y + size * 0.3} width={size * 0.3} height={size * 0.5} fill={roofColor} opacity={0.4} rx={1} />
    </g>
  );
}

const SCENE_RENDERERS: Record<IllustrationScene, (tone: IllustrationTone) => ReactNode> = {
  mountains: (tone) => {
    const palette = tone === "peach"
      ? { sky: "#FDE8DA", far: "#E8C4B8", mid: "#D4A898", near: "#2D3A5C", sun: "#F5D5C8", tree: "#5A7A6A" }
      : { sky: "#E8F0F4", far: "#C4D8E0", mid: "#A8C8D4", near: "#2D5A4A", sun: "#F0E8D0", tree: "#7A9E8E" };
    return (
      <>
        <rect width={320} height={180} fill={palette.sky} rx={16} />
        <Circle cx={250} cy={45} r={28} fill={palette.sun} />
        <Circle cx={230} cy={38} r={20} fill={palette.sun} opacity={0.5} />
        <Mountain points={`0,180 60,80 130,180`} fill={palette.far} />
        <Mountain points={`80,180 170,60 260,180`} fill={palette.mid} />
        <Mountain points={`180,180 260,90 320,180`} fill={palette.near} opacity={0.7} />
        <Tree x={50} y={140} color={palette.tree} />
        <Tree x={280} y={130} color={palette.tree} />
        <House x={140} y={120} size={24} wallColor="#FFF5EE" roofColor={palette.near} />
      </>
    );
  },

  underwater: (tone) => {
    const palette = tone === "blue"
      ? { water: "#D4E8F0", deep: "#A8C8D8", plant: "#7AA88E", fish1: "#F0C4B8", fish2: "#C4D4F0" }
      : { water: "#D8ECE4", deep: "#A8D5C4", plant: "#5A8A70", fish1: "#F5D5C8", fish2: "#B8D0E8" };
    return (
      <>
        <rect width={320} height={180} fill={palette.water} rx={16} />
        <Wave d="M0,60 Q40,40 80,55 T160,50 T240,58 T320,48 L320,180 L0,180 Z" fill={palette.deep} opacity={0.5} />
        <Wave d="M0,90 Q50,70 100,85 T200,78 T320,88 L320,180 L0,180 Z" fill={palette.deep} opacity={0.35} />
        <Fish x={80} y={100} size={18} fill={palette.fish1} />
        <Fish x={220} y={80} size={14} fill={palette.fish2} />
        <Fish x={160} y={130} size={12} fill={palette.fish1} opacity={0.7} />
        <Plant x={40} y={175} h={40} color={palette.plant} />
        <Plant x={120} y={175} h={55} color={palette.plant} />
        <Plant x={200} y={175} h={35} color={palette.plant} />
        <Plant x={280} y={175} h={45} color={palette.plant} />
        <Circle cx={160} cy={50} r={6} fill="#FFFFFF" opacity={0.4} />
        <Circle cx={200} cy={35} r={4} fill="#FFFFFF" opacity={0.3} />
        <Circle cx={120} cy={42} r={3} fill="#FFFFFF" opacity={0.25} />
      </>
    );
  },

  garden: (tone) => {
    const palette = tone === "warm"
      ? { sky: "#FDE8DA", ground: "#E8F0E4", flower1: "#F0C4B8", flower2: "#D4C4F0", tree: "#7A9E8E" }
      : { sky: "#E8F4EC", ground: "#D8ECE4", flower1: "#F5D5C8", flower2: "#C4D4F0", tree: "#5A8A70" };
    return (
      <>
        <rect width={320} height={180} fill={palette.sky} rx={16} />
        <rect x={0} y={120} width={320} height={60} fill={palette.ground} rx={0} />
        <Circle cx={60} cy={40} r={22} fill={palette.flower1} opacity={0.6} />
        <Circle cx={260} cy={50} r={18} fill={palette.flower2} opacity={0.5} />
        <Tree x={160} y={110} color={palette.tree} />
        <Plant x={80} y={170} h={30} color={palette.tree} />
        <Plant x={240} y={170} h={35} color={palette.tree} />
        <Circle cx={100} cy={140} r={5} fill={palette.flower1} />
        <Circle cx={200} cy={145} r={4} fill={palette.flower2} />
        <Circle cx={140} cy={150} r={3.5} fill={palette.flower1} opacity={0.7} />
      </>
    );
  },

  sunset: (tone) => {
    const palette = tone === "peach"
      ? { sky1: "#F5D5C8", sky2: "#F0C4B8", sun: "#FFE0C0", mountain: "#2D3A5C", ground: "#E8C4B8" }
      : { sky1: "#E8D0F0", sky2: "#D4C4E8", sun: "#F0E0D0", mountain: "#3A4A6C", ground: "#C8B8D8" };
    return (
      <>
        <rect width={320} height={180} fill={palette.sky1} rx={16} />
        <rect x={0} y={80} width={320} height={100} fill={palette.sky2} opacity={0.5} rx={0} />
        <Circle cx={160} cy={70} r={35} fill={palette.sun} />
        <Circle cx={160} cy={70} r={50} fill={palette.sun} opacity={0.3} />
        <Mountain points={`0,180 80,100 160,180`} fill={palette.mountain} opacity={0.6} />
        <Mountain points={`100,180 200,80 320,180`} fill={palette.mountain} opacity={0.8} />
        <rect x={0} y={155} width={320} height={25} fill={palette.ground} rx={0} />
      </>
    );
  },

  abstract: (tone) => {
    const palette = tone === "sage"
      ? { c1: "#A8D5C4", c2: "#F0C4B8", c3: "#C4D4F0", c4: "#F5D5C8", bg: "#F0F5F2" }
      : { c1: "#F0C4B8", c2: "#C4D4F0", c3: "#D4C4F0", c4: "#F5D5C8", bg: "#F5F0EE" };
    return (
      <>
        <rect width={320} height={180} fill={palette.bg} rx={16} />
        <Circle cx={80} cy={60} r={40} fill={palette.c1} opacity={0.5} />
        <Circle cx={220} cy={100} r={50} fill={palette.c2} opacity={0.4} />
        <Circle cx={160} cy={50} r={25} fill={palette.c3} opacity={0.6} />
        <rect x={120} y={100} width={60} height={60} rx={12} fill={palette.c4} opacity={0.45} />
        <rect x={40} y={110} width={40} height={40} rx={20} fill={palette.c1} opacity={0.35} />
      </>
    );
  },
};

export const IllustrationBlock = forwardRef<HTMLDivElement, IllustrationBlockProps>(function IllustrationBlock(
  { scene = "mountains", tone = "sage", className, ...rest },
  ref,
) {
  const classes = ["soft-illustration", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="soft-illustration" {...rest}>
      <svg viewBox="0 0 320 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        {SCENE_RENDERERS[scene](tone)}
      </svg>
    </div>
  );
});
