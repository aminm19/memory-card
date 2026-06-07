import { useState } from 'react'
import './App.css'
import CardTile from './CardTile'
import usePokemonCards from './usePokemonCards'

function App() {
  const [level, setLevel] = useState('easy')
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [selectedIds, setSelectedIds] = useState(new Set())
  const [status, setStatus] = useState('Pick a Pokémon')
  const [isGameOver, setIsGameOver] = useState(false)

  const { cards, loading, error, reshuffle } = usePokemonCards(level)

  const handleLevelChange = (newLevel) => {
    setLevel(newLevel)
    resetGame()
  }

  const handleCardClick = (cardId) => {
    if (isGameOver || loading) {
      return
    }

    if (selectedIds.has(cardId)) {
      setStatus('Oops! You already picked that one.')
      setIsGameOver(true)
      setBestScore((prevBest) => Math.max(prevBest, score))
      return
    }

    const newSelected = new Set(selectedIds)
    newSelected.add(cardId)
    const nextScore = score + 1

    setSelectedIds(newSelected)
    setScore(nextScore)

    if (nextScore === cards.length) {
      setStatus('You won! Great memory.')
      setIsGameOver(true)
      setBestScore((prevBest) => Math.max(prevBest, nextScore))
    } else {
      setStatus('Nice! Keep going.')
      reshuffle()
    }
  }

  const resetGame = () => {
    setScore(0)
    setSelectedIds(new Set())
    setStatus('Pick a Pokémon')
    setIsGameOver(false)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Pokémon Memory Game</h1>
      </header>

      <section className="controls">
        <div className="level-selector">
          <button
            className={`level-btn ${level === 'easy' ? 'active' : ''}`}
            onClick={() => handleLevelChange('easy')}
          >
            Easy (5 cards)
          </button>
          <button
            className={`level-btn ${level === 'medium' ? 'active' : ''}`}
            onClick={() => handleLevelChange('medium')}
          >
            Medium (10 cards)
          </button>
          <button
            className={`level-btn ${level === 'hard' ? 'active' : ''}`}
            onClick={() => handleLevelChange('hard')}
          >
            Hard (15 cards)
          </button>
        </div>
      </section>

      <section className="scoreboard">
        <div className="score-item">
          <span className="score-label">Current Score:</span>
          <span className="score-value">{score}</span>
        </div>
        <div className="score-item">
          <span className="score-label">Best Score:</span>
          <span className="score-value">{bestScore}</span>
        </div>
      </section>

      <section className="status-banner">
        <p>{status}</p>
      </section>

      {loading && <div className="loading">Loading Pokémon...</div>}
      {error && <div className="error">Error: {error}</div>}

      {!loading && !error && (
        <section className="game-board">
          <div className="card-grid">
            {cards.map((card) => (
              <CardTile
                key={card.id}
                card={card}
                onClick={() => handleCardClick(card.id)}
                isSelected={selectedIds.has(card.id)}
              />
            ))}
          </div>
        </section>
      )}

      {isGameOver && (
        <section className="game-over">
          <button className="reset-btn" onClick={resetGame}>
            Try Again
          </button>
        </section>
      )}
    </div>
  )
}

export default App
