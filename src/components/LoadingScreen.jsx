import { motion } from 'framer-motion'

/**
 * LoadingScreen
 * Full-screen animated loading state shown while lazy-loaded chunks are fetching.
 * Uses EcoSari brand colours — no external dependencies beyond framer-motion.
 */
export default function LoadingScreen() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F1F5F4',
        zIndex: 9999,
        gap: '1.5rem',
      }}
    >
      {/* Animated logo ring */}
      <motion.div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          border: '4px solid #e2e8e5',
          borderTopColor: '#1B5E20',
          borderRightColor: '#2E7D32',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
      />

      {/* Pulsing brand text */}
      <motion.p
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 600,
          fontSize: '1rem',
          color: '#1B5E20',
          letterSpacing: '0.05em',
        }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        EcoSari Village
      </motion.p>

      <motion.p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.8rem',
          color: '#616161',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        Memuat halaman…
      </motion.p>
    </div>
  )
}
