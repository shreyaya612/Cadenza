import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

export default function MusicalLandscape() {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const skyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 32])
  const farHillsY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 48])
  const midHillsY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 24])
  const waveY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -14])

  return (
    <div ref={ref} className="musical-landscape" aria-hidden="true">
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="landscape-svg"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#080c1a" />
            <stop offset="38%" stopColor="#141c3c" />
            <stop offset="68%" stopColor="#2e2958" />
            <stop offset="88%" stopColor="#6c1a30" />
            <stop offset="100%" stopColor="#b83b3b" />
          </linearGradient>

          <radialGradient id="horizonSun" cx="68%" cy="66%" r="44%">
            <stop offset="0%" stopColor="#f28d6b" stopOpacity="0.58" />
            <stop offset="40%" stopColor="#c43844" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#192246" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f2da9f" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#dfba70" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#dfba70" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="farHillGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#21204c" />
            <stop offset="100%" stopColor="#3c1b35" />
          </linearGradient>

          <linearGradient id="midHillGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#32142b" />
            <stop offset="100%" stopColor="#171229" />
          </linearGradient>

          <linearGradient id="frontTerraceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#160c1f" />
            <stop offset="100%" stopColor="#080c1a" />
          </linearGradient>

          <linearGradient id="soundRibbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b86b8" stopOpacity="0.15" />
            <stop offset="32%" stopColor="#e25445" stopOpacity="0.72" />
            <stop offset="64%" stopColor="#dfba70" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f27263" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id="pavilionGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f2da9f" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#e25445" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Twilight sky & horizon aura */}
        <rect width="1440" height="760" fill="url(#skyGrad)" />
        <rect width="1440" height="760" fill="url(#horizonSun)" />

        {/* Celestial layer */}
        <motion.g style={{ y: skyY }}>
          <circle cx="1090" cy="170" r="110" fill="url(#moonGlow)" />
          <path
            d="M1098 134a36 36 0 1 0 32 52a28 28 0 1 1-32-52Z"
            fill="#f2da9f"
            opacity="0.88"
          />
          {[
            [180, 94, 1.8],
            [270, 146, 1.3],
            [420, 74, 2.0],
            [590, 118, 1.4],
            [740, 82, 1.7],
            [880, 148, 1.3],
            [975, 68, 2.1],
            [1230, 110, 1.6],
            [1320, 195, 1.4],
            [330, 215, 1.2],
          ].map(([cx, cy, r], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={r}
              fill="#faf5ec"
              opacity={0.35 + (idx % 3) * 0.2}
            />
          ))}

          {/* Distant sweeping staff lines in the upper twilight */}
          {[0, 1, 2, 3, 4].map((line) => (
            <path
              key={line}
              d={`M-40 ${250 + line * 16} Q 380 ${210 + line * 14}, 760 ${268 + line * 13} T 1500 ${236 + line * 15}`}
              fill="none"
              stroke="#c4bfe6"
              strokeOpacity={0.14 - line * 0.015}
              strokeWidth="1.2"
            />
          ))}

          {/* Three subtle floating notes along the upper staff */}
          <g fill="#f2da9f" opacity="0.52">
            <g transform="translate(860 226)">
              <ellipse cx="0" cy="0" rx="6.5" ry="4.5" transform="rotate(-18)" />
              <rect x="5" y="-26" width="1.6" height="26" />
              <path d="M6.6 -26 C 16 -22, 16 -13, 10 -9" fill="none" stroke="#f2da9f" strokeWidth="1.6" />
            </g>
            <g transform="translate(960 202)">
              <ellipse cx="0" cy="0" rx="6" ry="4.2" transform="rotate(-18)" />
              <ellipse cx="18" cy="-4" rx="6" ry="4.2" transform="rotate(-18)" />
              <rect x="4.5" y="-26" width="1.5" height="26" />
              <rect x="22.5" y="-30" width="1.5" height="26" />
              <path d="M5 -26 L24 -30 L24 -25 L5 -21 Z" />
            </g>
          </g>
        </motion.g>

        {/* Far mountain ridge + illuminated conservatory spire */}
        <motion.g style={{ y: farHillsY }}>
          <path
            d="M0 490 Q 220 400, 440 445 T 890 412 T 1240 450 L 1440 420 L 1440 760 L 0 760 Z"
            fill="url(#farHillGrad)"
            opacity="0.92"
          />

          {/* Distant Illuminated Musical Conservatory Silhouette */}
          <g transform="translate(935 332)">
            <ellipse cx="78" cy="96" rx="115" ry="38" fill="#e25445" opacity="0.22" />
            <path
              d="M22 96 L22 52 L42 52 L42 36 Q78 8, 114 36 L114 52 L134 52 L134 96 Z"
              fill="#22112a"
              stroke="#dfba70"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
            <rect x="76" y="4" width="3" height="18" fill="#f2da9f" opacity="0.8" />
            {/* Glowing conservatory arches */}
            {[48, 66, 84, 102].map((ax) => (
              <rect
                key={ax}
                x={ax}
                y="56"
                width="9"
                height="24"
                rx="4.5"
                fill="url(#pavilionGlow)"
              />
            ))}
          </g>
        </motion.g>

        {/* Midground velvet hills */}
        <motion.g style={{ y: midHillsY }}>
          <path
            d="M0 540 C 260 470, 520 580, 820 510 C 1060 455, 1260 510, 1440 475 L 1440 760 L 0 760 Z"
            fill="url(#midHillGrad)"
          />
          <path
            d="M0 540 C 260 470, 520 580, 820 510 C 1060 455, 1260 510, 1440 475"
            fill="none"
            stroke="#e25445"
            strokeOpacity="0.32"
            strokeWidth="2"
          />
        </motion.g>

        {/* Flowing soundwave ribbon across the valley */}
        <motion.g style={{ y: waveY }}>
          <path
            d="M-20 568 C 180 518, 320 622, 540 554 C 760 486, 940 606, 1160 532 C 1285 490, 1370 512, 1460 538"
            fill="none"
            stroke="url(#soundRibbon)"
            strokeWidth="3.2"
          />
          <path
            d="M-20 582 C 190 542, 340 632, 550 568 C 770 502, 950 618, 1175 546 C 1295 508, 1380 526, 1460 552"
            fill="none"
            stroke="#dfba70"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
        </motion.g>

        {/* Foreground architectural piano-key terrace silhouette */}
        <g>
          <path
            d="M0 640 Q 420 600, 760 634 T 1440 618 L 1440 760 L 0 760 Z"
            fill="url(#frontTerraceGrad)"
          />
          {/* Subtle illuminated piano-inspired terrace balustrade on right */}
          <g transform="translate(890 618)" opacity="0.58">
            {Array.from({ length: 18 }).map((_, i) => (
              <rect
                key={i}
                x={i * 22}
                y={8}
                width={17}
                height={34}
                rx={2}
                fill="#faf5ec"
                fillOpacity={0.07}
                stroke="#dfba70"
                strokeOpacity={0.18}
                strokeWidth="0.7"
              />
            ))}
            {[0, 1, 3, 4, 5, 7, 8, 10, 11, 12, 14, 15].map((i) => (
              <rect
                key={'blk' + i}
                x={i * 22 + 13}
                y={8}
                width={10}
                height={20}
                rx={1.5}
                fill="#080c1a"
                stroke="#e25445"
                strokeOpacity={0.22}
                strokeWidth="0.6"
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  )
}
