import { Component } from 'react'
import { RefreshCw, Home } from 'lucide-react'

/**
 * ErrorBoundary
 * Class-based React Error Boundary.
 * Wraps the entire application in main.jsx so any uncaught runtime error
 * is caught here and shown as a graceful recovery UI instead of a blank screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // In production you would send this to an error tracking service (e.g. Sentry)
    console.error('[ErrorBoundary] Uncaught error:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  handleGoHome = () => {
    this.setState({ hasError: false, error: null })
    window.location.href = '/'
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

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
        {/* Error icon */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: '#FFF3E0',
            border: '2px solid #FFE0B2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
          }}
        >
          <span style={{ fontSize: '2.5rem' }}>⚠️</span>
        </div>

        <h1
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: 'clamp(1.4rem, 4vw, 2rem)',
            fontWeight: 700,
            color: '#212121',
            marginBottom: '0.75rem',
          }}
        >
          Terjadi Kesalahan
        </h1>

        <p
          style={{
            fontSize: '1rem',
            color: '#616161',
            maxWidth: '460px',
            lineHeight: 1.7,
            marginBottom: '0.5rem',
          }}
        >
          Halaman mengalami error yang tidak terduga. Silakan coba refresh atau
          kembali ke beranda.
        </p>

        {/* Error detail (only shown in dev) */}
        {import.meta.env.DEV && this.state.error && (
          <pre
            style={{
              marginTop: '1rem',
              marginBottom: '1.5rem',
              padding: '1rem',
              backgroundColor: '#fff',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '0.75rem',
              color: '#c62828',
              maxWidth: '640px',
              textAlign: 'left',
              overflowX: 'auto',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {this.state.error.toString()}
          </pre>
        )}

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1.5rem' }}>
          <button
            onClick={this.handleReset}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#1B5E20',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            <RefreshCw size={16} />
            Coba Lagi
          </button>

          <button
            onClick={this.handleGoHome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#fff',
              color: '#1B5E20',
              border: '2px solid #1B5E20',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            <Home size={16} />
            Kembali ke Beranda
          </button>
        </div>

        <p
          style={{
            marginTop: '3rem',
            fontSize: '0.8rem',
            color: '#9E9E9E',
          }}
        >
          © {new Date().getFullYear()} EcoSari Village — Desa Sarimukti
        </p>
      </div>
    )
  }
}
