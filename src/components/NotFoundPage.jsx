import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, AlertTriangle } from 'lucide-react'

/**
 * NotFoundPage
 * Branded 404 page displayed when the user navigates to an unknown route.
 * Keeps the EcoSari design language without relying on Header/Footer
 * (those are only used on the landing page).
 */
export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F1F5F4',
        padding: '2rem',
        textAlign: 'center',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Animated icon */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        style={{
          width: 96,
          height: 96,
          borderRadius: '50%',
          backgroundColor: '#E8F5E9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2rem',
          border: '2px solid #C8E6C9',
        }}
      >
        <AlertTriangle size={48} color="#2E7D32" strokeWidth={1.5} />
      </motion.div>

      {/* 404 heading */}
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontSize: 'clamp(3rem, 8vw, 6rem)',
          fontWeight: 800,
          color: '#1B5E20',
          lineHeight: 1,
          marginBottom: '0.5rem',
        }}
      >
        404
      </motion.h1>

      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.18 }}
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
          fontWeight: 600,
          color: '#212121',
          marginBottom: '0.75rem',
        }}
      >
        Halaman Tidak Ditemukan
      </motion.h2>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.26 }}
        style={{
          fontSize: '1rem',
          color: '#616161',
          maxWidth: '440px',
          lineHeight: 1.7,
          marginBottom: '2.5rem',
        }}
      >
        Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
        Silakan kembali ke halaman utama.
      </motion.p>

      {/* Back home button */}
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.34 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => navigate('/')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.75rem 1.75rem',
          backgroundColor: '#1B5E20',
          color: '#ffffff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '1rem',
          fontWeight: 600,
          fontFamily: "'Poppins', sans-serif",
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(27, 94, 32, 0.3)',
        }}
      >
        <Home size={18} />
        Kembali ke Beranda
      </motion.button>

      {/* Subtle brand footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          fontSize: '0.8rem',
          color: '#9E9E9E',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        © {new Date().getFullYear()} EcoSari Village — Desa Sarimukti
      </motion.p>
    </div>
  )
}
