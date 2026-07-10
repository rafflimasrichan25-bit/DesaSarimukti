import { motion } from 'framer-motion'
import { WifiOff, RefreshCw } from 'lucide-react'

/**
 * NetworkError
 * Utility component for data-fetching pages to display when a network
 * request fails or the user is offline.
 *
 * Usage:
 *   <NetworkError onRetry={() => fetchData()} />
 */
export default function NetworkError({ onRetry, message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        padding: '3rem 2rem',
        textAlign: 'center',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          backgroundColor: '#FFF8E1',
          border: '2px solid #FFE082',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <WifiOff size={32} color="#F57C00" strokeWidth={1.5} />
      </div>

      {/* Text */}
      <div>
        <p
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: '1rem',
            color: '#212121',
            marginBottom: '0.25rem',
          }}
        >
          Gagal Memuat Data
        </p>
        <p
          style={{
            fontSize: '0.875rem',
            color: '#616161',
            maxWidth: '320px',
            lineHeight: 1.6,
          }}
        >
          {message || 'Periksa koneksi internet Anda dan coba lagi.'}
        </p>
      </div>

      {/* Retry button */}
      {onRetry && (
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onRetry}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.6rem 1.25rem',
            backgroundColor: '#1B5E20',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '0.875rem',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          <RefreshCw size={15} />
          Coba Lagi
        </motion.button>
      )}
    </motion.div>
  )
}
