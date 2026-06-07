import { useState } from 'react'
import './App.css'
import CardTile from './CardTile'

function App() {
  const [level, setLevel] = useState('easy')
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [selectedIds, setSelectedIds] = useState(new Set())
  const [status, setStatus] = useState('Pick a Pokémon')
  const [isGameOver, setIsGameOver] = useState(false)

  // Placeholder cards based on level
  const getCardCount = () => {
    switch (level) {
      case 'easy':
        return 5
      case 'medium':
        return 10
      case 'hard':
        return 15
      default:
        return 5
    }
  }

  const cardCount = getCardCount()
  const placeholderCards = Array.from({ length: cardCount }, (_, i) => ({
    id: i + 1,
    name: `Card ${i + 1}`,
    sprite: null,
  }))

  const handleLevelChange = (newLevel) => {
    setLevel(newLevel)
    resetGame()
  }

  const handleCardClick = (cardId) => {
    if (selectedIds.has(cardId)) {
      setStatus('Oops! You already picked that one.')
      setIsGameOver(true)
      if (score > bestScore) {
        setBestScore(score)
      }
    } else {
      const newSelected = new Set(selectedIds)
      newSelected.add(cardId)
      setSelectedIds(newSelected)
      setScore(score + 1)
      setStatus('Nice! Keep going.')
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

      <section className="game-board">
        <div className="card-grid">
          {placeholderCards.map((card) => (
            <CardTile
              key={card.id}
              card={card}
              onClick={() => handleCardClick(card.id)}
              isSelected={selectedIds.has(card.id)}
            />
          ))}
        </div>
      </section>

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
