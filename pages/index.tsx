import { useState } from 'react'
import Head from 'next/head'

interface Coin {
  title: string
  price: string
  year: string
  country: string
  link: string
  imageUrl: string
  potentialScore: number
  reasoning: string
}

export default function Home() {
  const [coins, setCoins] = useState<Coin[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const searchCoins = async () => {
    setLoading(true)
    setError('')
    setCoins([])

    try {
      const response = await fetch('/api/search')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de la recherche')
      }

      setCoins(data.coins)
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>MA-SHOPS Coin Investment Finder</title>
        <meta name="description" content="Trouvez des pièces à fort potentiel d'investissement sur MA-SHOPS" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main style={styles.main}>
        <div style={styles.container}>
          <h1 style={styles.title}>🪙 MA-SHOPS Investment Finder</h1>
          <p style={styles.subtitle}>
            Recherchez des pièces à moins de 50€ avec un potentiel de 10K€ en 2030
          </p>

          <button
            onClick={searchCoins}
            disabled={loading}
            style={{
              ...styles.button,
              ...(loading ? styles.buttonDisabled : {}),
            }}
          >
            {loading ? '🔍 Recherche en cours...' : '🚀 Lancer la recherche'}
          </button>

          {error && (
            <div style={styles.error}>
              ⚠️ {error}
            </div>
          )}

          {loading && (
            <div style={styles.loadingContainer}>
              <div style={styles.spinner}></div>
              <p style={styles.loadingText}>Analyse des pièces sur MA-SHOPS...</p>
            </div>
          )}

          {coins.length > 0 && (
            <div style={styles.results}>
              <h2 style={styles.resultsTitle}>
                🎯 {coins.length} Pièce{coins.length > 1 ? 's' : ''} trouvée{coins.length > 1 ? 's' : ''}
              </h2>

              <div style={styles.grid}>
                {coins.map((coin, index) => (
                  <div key={index} style={styles.card}>
                    <div style={styles.cardHeader}>
                      <span style={styles.badge}>Score: {coin.potentialScore}/10</span>
                    </div>

                    {coin.imageUrl && (
                      <img
                        src={coin.imageUrl}
                        alt={coin.title}
                        style={styles.image}
                      />
                    )}

                    <h3 style={styles.coinTitle}>{coin.title}</h3>

                    <div style={styles.details}>
                      <div style={styles.detailRow}>
                        <span style={styles.label}>💰 Prix:</span>
                        <span style={styles.price}>{coin.price}</span>
                      </div>
                      <div style={styles.detailRow}>
                        <span style={styles.label}>📅 Année:</span>
                        <span>{coin.year}</span>
                      </div>
                      <div style={styles.detailRow}>
                        <span style={styles.label}>🌍 Pays:</span>
                        <span>{coin.country}</span>
                      </div>
                    </div>

                    <div style={styles.reasoning}>
                      <strong>💡 Potentiel:</strong>
                      <p>{coin.reasoning}</p>
                    </div>

                    <a
                      href={coin.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.link}
                    >
                      Voir sur MA-SHOPS →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: '100vh',
    padding: '2rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
    marginBottom: '1rem',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
  },
  subtitle: {
    fontSize: '1.2rem',
    textAlign: 'center',
    color: 'rgba(255,255,255,0.95)',
    marginBottom: '2rem',
  },
  button: {
    display: 'block',
    margin: '0 auto 2rem',
    padding: '1rem 2rem',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: 'white',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease',
  },
  buttonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },
  error: {
    background: 'rgba(255,100,100,0.9)',
    color: 'white',
    padding: '1rem',
    borderRadius: '10px',
    textAlign: 'center',
    marginBottom: '2rem',
  },
  loadingContainer: {
    textAlign: 'center',
    padding: '3rem',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid rgba(255,255,255,0.3)',
    borderTop: '5px solid white',
    borderRadius: '50%',
    margin: '0 auto 1rem',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    color: 'white',
    fontSize: '1.1rem',
  },
  results: {
    marginTop: '2rem',
  },
  resultsTitle: {
    color: 'white',
    fontSize: '2rem',
    textAlign: 'center',
    marginBottom: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    background: 'white',
    borderRadius: '15px',
    padding: '1.5rem',
    boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s ease',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '1rem',
  },
  badge: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'contain',
    borderRadius: '10px',
    marginBottom: '1rem',
    background: '#f5f5f5',
  },
  coinTitle: {
    fontSize: '1.2rem',
    marginBottom: '1rem',
    color: '#333',
    lineHeight: '1.4',
  },
  details: {
    marginBottom: '1rem',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.5rem 0',
    borderBottom: '1px solid #eee',
  },
  label: {
    fontWeight: '600',
    color: '#666',
  },
  price: {
    color: '#f5576c',
    fontWeight: 'bold',
    fontSize: '1.1rem',
  },
  reasoning: {
    background: '#f8f9fa',
    padding: '1rem',
    borderRadius: '10px',
    marginTop: '1rem',
    marginBottom: '1rem',
    fontSize: '0.9rem',
    color: '#555',
    lineHeight: '1.6',
  },
  link: {
    display: 'block',
    textAlign: 'center',
    padding: '0.8rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    borderRadius: '10px',
    fontWeight: 'bold',
    marginTop: '1rem',
    transition: 'transform 0.2s ease',
  },
}
