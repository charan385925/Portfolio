import { motion, useReducedMotion } from 'framer-motion';

const DATA_NODES = [
  { id: 1, cx: 180, cy: 190 },
  { id: 2, cx: 390, cy: 145 },
  { id: 3, cx: 640, cy: 235 },
  { id: 4, cx: 920, cy: 170 },
  { id: 5, cx: 1180, cy: 260 },
];

export default function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F4F6F8]"
      aria-hidden="true"
    >
      {/* Subtle Dotted Grid Pattern (~7% opacity) */}
      <div className="bg-dotted-grid absolute inset-0 opacity-45" />

      {/* Slowly Moving Abstract Soft Mist-Blue Gradient Shapes */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 32, -16, 0], y: [0, 18, -12, 0] }
        }
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-28 top-16 hidden h-[28rem] w-[28rem] rounded-full bg-[#E3E9EF] opacity-70 blur-[90px] sm:block"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -28, 18, 0], y: [0, -18, 22, 0] }
        }
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-[42%] hidden h-[26rem] w-[26rem] rounded-full bg-[#647D91]/[0.08] blur-[100px] sm:block"
      />

      {/* Abstract Line-Chart Curve & Minimal Connected Data Nodes (~8% opacity) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 hidden h-full w-full opacity-[0.1] sm:block"
      >
        <motion.path
          d="M-40 520 C 210 470, 360 585, 620 495 C 880 405, 1120 540, 1480 430"
          stroke="#647D91"
          strokeWidth="1.25"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  d: [
                    'M-40 520 C 210 470, 360 585, 620 495 C 880 405, 1120 540, 1480 430',
                    'M-40 500 C 230 510, 380 550, 640 470 C 900 430, 1100 505, 1480 455',
                    'M-40 520 C 210 470, 360 585, 620 495 C 880 405, 1120 540, 1480 430',
                  ],
                }
          }
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Connected Minimal Data Nodes */}
        <polyline
          points="180,190 390,145 640,235 920,170 1180,260"
          stroke="#647D91"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        {DATA_NODES.map((node, i) => (
          <motion.circle
            key={node.id}
            cx={node.cx}
            cy={node.cy}
            r="3.5"
            fill="#647D91"
            animate={
              prefersReducedMotion
                ? undefined
                : { cy: [node.cy, node.cy - 8, node.cy] }
            }
            transition={{
              duration: 9 + i * 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  );
}
