import { Box, Typography } from '@mui/material'
import { motion, useReducedMotion } from 'framer-motion'
import { AUTH_COLORS } from './loginTheme'

const TICK_ANGLES = Array.from({ length: 48 }, (_, index) => index * 7.5)
const PERSPECTIVE_COLUMNS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]
const HORIZONTAL_ROWS = [0.06, 0.15, 0.27, 0.43, 0.63, 0.88]

function VisionCameraIllustration() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: { xs: 400, md: '100vh' },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        px: { xs: 3, sm: 5, lg: 6 },
        pt: { xs: 5, md: 4 },
        pb: { xs: 14, md: 18 },
        background: `linear-gradient(170deg, #FFFDF9 0%, ${AUTH_COLORS.softBackground} 58%, #FFEDD5 100%)`,
        borderRight: { md: '1px solid rgba(249, 115, 22, 0.12)' },
        borderBottom: { xs: '1px solid rgba(249, 115, 22, 0.12)', md: 'none' },
      }}
    >
      {/* Soft ambient warm orange radial glow */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: '38%',
          left: '36%',
          transform: 'translate(-50%, -50%)',
          width: { xs: 320, sm: 460 },
          height: { xs: 320, sm: 460 },
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(251, 146, 60, 0.18) 0%, rgba(253, 186, 116, 0.08) 45%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Center Lockup: Lens Reticle | Mould Protector / Powered by Paheej */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 650,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: 'center',
          justifyContent: 'center',
          gap: { xs: 3, sm: 3.5, lg: 4.5 },
        }}
      >
        {/* Precision Optical Lens & Calibration Reticle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ flexShrink: 0 }}
        >
          <Box
            sx={{
              position: 'relative',
              width: { xs: 210, sm: 235, lg: 265 },
              height: { xs: 210, sm: 235, lg: 265 },
            }}
          >
            <svg
              viewBox="0 0 280 280"
              width="100%"
              height="100%"
              fill="none"
              role="img"
              aria-label="Mould Protector optical lens reticle"
              style={{ overflow: 'visible' }}
            >
              <defs>
                <linearGradient id="vcCrossH" x1="12" y1="140" x2="268" y2="140" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
                  <stop offset="28%" stopColor="#F97316" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#EA580C" stopOpacity="0.8" />
                  <stop offset="72%" stopColor="#F97316" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="vcCrossV" x1="140" y1="12" x2="140" y2="268" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
                  <stop offset="28%" stopColor="#F97316" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#EA580C" stopOpacity="0.8" />
                  <stop offset="72%" stopColor="#F97316" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="vcRingMetal" x1="78" y1="78" x2="202" y2="202" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3F3F46" />
                  <stop offset="50%" stopColor="#1C1C1F" />
                  <stop offset="100%" stopColor="#0F0F12" />
                </linearGradient>
                <radialGradient id="vcGlassDepth" cx="44%" cy="40%" r="58%">
                  <stop offset="0%" stopColor="#4A2B18" />
                  <stop offset="35%" stopColor="#211613" />
                  <stop offset="75%" stopColor="#121215" />
                  <stop offset="100%" stopColor="#09090B" />
                </radialGradient>
                <radialGradient id="vcLensGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#F97316" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft shadow behind lens */}
              <circle cx="140" cy="144" r="66" fill="#171717" fillOpacity="0.1" />

              {/* Four Corner Focus Brackets */}
              <motion.g
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }}
              >
                <path d="M36 58 L36 36 L58 36" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M222 36 L244 36 L244 58" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M36 222 L36 244 L58 244" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M222 244 L244 244 L244 222" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </motion.g>

              {/* Crosshair Lines */}
              <line x1="12" y1="140" x2="268" y2="140" stroke="url(#vcCrossH)" strokeWidth="1.2" />
              <line x1="140" y1="12" x2="140" y2="268" stroke="url(#vcCrossV)" strokeWidth="1.2" />

              {/* Slowly Rotating Calibrated Outer Tick Ring */}
              <g transform="translate(140 140)">
                <motion.g
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="94"
                    fill="none"
                    stroke="rgba(249, 115, 22, 0.24)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="82"
                    fill="none"
                    stroke="rgba(249, 115, 22, 0.18)"
                    strokeWidth="1"
                  />
                  {/* Calibration ticks */}
                  {TICK_ANGLES.map((angle) => {
                    const rad = (angle * Math.PI) / 180
                    const isMajor = angle % 30 === 0
                    const r1 = isMajor ? 84 : 86
                    const r2 = 91
                    return (
                      <line
                        key={angle}
                        x1={Math.cos(rad) * r1}
                        y1={Math.sin(rad) * r1}
                        x2={Math.cos(rad) * r2}
                        y2={Math.sin(rad) * r2}
                        stroke={isMajor ? 'rgba(234, 88, 12, 0.55)' : 'rgba(249, 115, 22, 0.28)'}
                        strokeWidth={isMajor ? '1.3' : '0.9'}
                        strokeLinecap="round"
                      />
                    )
                  })}
                  {/* Precision orange accent arcs */}
                  <path
                    d="M 52 -52 A 74 74 0 0 1 74 0"
                    stroke="#F97316"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                  <path
                    d="M -68 28 A 74 74 0 0 1 -52 -52"
                    stroke="#FB923C"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.65"
                  />
                </motion.g>
              </g>

              {/* Outer Dark Charcoal Lens Housing */}
              <circle
                cx="140"
                cy="140"
                r="64"
                fill="url(#vcRingMetal)"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
              />
              <circle
                cx="140"
                cy="140"
                r="56"
                fill="none"
                stroke="#F97316"
                strokeWidth="1.5"
                strokeOpacity="0.72"
              />
              <circle
                cx="140"
                cy="140"
                r="50"
                fill="#141416"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="1"
              />

              {/* Subtle Breathing / Focusing Inner Optical Glass */}
              <g transform="translate(140 140)">
                <motion.g
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.028, 1] }
                  }
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }}
                >
                  <circle cx="0" cy="0" r="44" fill="url(#vcGlassDepth)" />
                  <circle
                    cx="0"
                    cy="0"
                    r="34"
                    fill="none"
                    stroke="rgba(253, 186, 116, 0.22)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="23"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.12)"
                    strokeWidth="1"
                  />
                  <circle cx="0" cy="0" r="20" fill="url(#vcLensGlow)" />
                  <circle cx="0" cy="0" r="8" fill="#171717" stroke="#FB923C" strokeWidth="1.4" />
                  <circle cx="0" cy="0" r="2.6" fill="#FDBA74" />

                  {/* Specular curved glass highlights */}
                  <path
                    d="M-26 -20 C-18 -31, -2 -36, 15 -31"
                    stroke="rgba(255,255,255,0.5)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 23 C22 18, 28 10, 30 1"
                    stroke="rgba(253, 186, 116, 0.45)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </motion.g>
              </g>

              {/* Tiny optical glint dots at crosshair-ring intersections */}
              <circle cx="76" cy="140" r="2.4" fill="#F97316" />
              <circle cx="204" cy="140" r="2.4" fill="#F97316" />
              <circle cx="140" cy="76" r="2.4" fill="#FB923C" />
              <circle cx="140" cy="204" r="2.4" fill="#FB923C" />
            </svg>
          </Box>
        </motion.div>

        {/* Vertical Accent Divider */}
        <Box
          aria-hidden="true"
          sx={{
            display: { xs: 'none', sm: 'block' },
            width: '1.5px',
            height: { sm: 132, lg: 152 },
            background:
              'linear-gradient(180deg, transparent 0%, rgba(249, 115, 22, 0.7) 50%, transparent 100%)',
            flexShrink: 0,
          }}
        />

        {/* Brand Title Lockup: Mould Protector / Powered by Paheej */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.15rem', lg: '2.55rem' },
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: AUTH_COLORS.charcoal,
                lineHeight: 1.12,
                whiteSpace: { sm: 'nowrap' },
              }}
            >
              Mould Protector
            </Typography>

            <Box
              sx={{
                mt: 1.35,
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', sm: 'flex-start' },
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  width: { xs: 24, lg: 34 },
                  height: '1.5px',
                  background: `linear-gradient(90deg, transparent 0%, ${AUTH_COLORS.primaryOrange} 100%)`,
                }}
              />
              <Typography
                sx={{
                  fontSize: { xs: '0.92rem', lg: '1.05rem' },
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  color: AUTH_COLORS.primaryOrange,
                  whiteSpace: 'nowrap',
                }}
              >
                Powered by Paheej
              </Typography>
              <Box
                sx={{
                  width: { xs: 24, lg: 34 },
                  height: '1.5px',
                  background: `linear-gradient(90deg, ${AUTH_COLORS.primaryOrange} 0%, transparent 100%)`,
                }}
              />
            </Box>
          </Box>
        </motion.div>
      </Box>

      {/* Bottom Horizon Glow + Perspective Grid Floor */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: { xs: 110, md: 155 },
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {/* Soft glowing horizon line */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.65, 1, 0.65] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'relative', width: '100%' }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '1.5px',
              background:
                'linear-gradient(90deg, transparent 4%, rgba(249, 115, 22, 0.45) 30%, #F97316 50%, rgba(249, 115, 22, 0.45) 70%, transparent 96%)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: -14,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '52%',
              height: 28,
              background:
                'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.32) 0%, rgba(251, 146, 60, 0.1) 55%, transparent 80%)',
              filter: 'blur(6px)',
            }}
          />
        </motion.div>

        {/* Perspective Grid SVG */}
        <svg
          viewBox="0 0 800 160"
          preserveAspectRatio="none"
          width="100%"
          height="100%"
          fill="none"
        >
          <defs>
            <linearGradient id="vcGridFade" x1="400" y1="0" x2="400" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#FB923C" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal perspective rows */}
          {HORIZONTAL_ROWS.map((ratio) => {
            const y = ratio * 160
            return (
              <line
                key={ratio}
                x1="0"
                y1={y}
                x2="800"
                y2={y}
                stroke="url(#vcGridFade)"
                strokeWidth="1"
              />
            )
          })}

          {/* Converging vertical perspective lines */}
          {PERSPECTIVE_COLUMNS.map((col) => {
            const topX = 400 + col * 52
            const bottomX = 400 + col * 140
            return (
              <line
                key={col}
                x1={topX}
                y1="0"
                x2={bottomX}
                y2="160"
                stroke="url(#vcGridFade)"
                strokeWidth="1"
              />
            )
          })}
        </svg>
      </Box>
    </Box>
  )
}

export default VisionCameraIllustration
