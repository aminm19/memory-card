import { useState, useRef, useEffect } from 'react'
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
  const [animationStage, setAnimationStage] = useState('idle')
  const animationTimeoutRef = useRef(null)
  const hasWon = score > 0 && score === (level === 'easy' ? 5 : level === 'medium' ? 10 : 15)

  const { cards, loading, error, reshuffle, refetchCards } = usePokemonCards(level)

  const handleLevelChange = (newLevel) => {
    setLevel(newLevel)
    resetGame()
  }

  const isAnimating = animationStage !== 'idle'

  const clearAnimationTimeout = () => {
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current)
      animationTimeoutRef.current = null
    }
  }

  const handleCardClick = (cardId) => {
    if (isGameOver || loading || isAnimating) {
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
      return
    }

    setStatus('Nice! Keep going.')
    setAnimationStage('toPokeball')

    animationTimeoutRef.current = window.setTimeout(() => {
      reshuffle()
      setAnimationStage('fromPokeball')
      animationTimeoutRef.current = window.setTimeout(() => {
        setAnimationStage('idle')
        animationTimeoutRef.current = null
      }, 400)
    }, 600)
  }

  useEffect(() => {
    return () => {
      clearAnimationTimeout()
    }
  }, [])

  const resetGame = () => {
    clearAnimationTimeout()
    setScore(0)
    setSelectedIds(new Set())
    setStatus('Pick a Pokémon')
    setIsGameOver(false)
    setAnimationStage('idle')
    refetchCards()
  }

  return (
    <div className="app">
      <header className="header">
        <label className="difficulty-select-wrapper">
          Difficulty
          <select
            className="difficulty-select"
            value={level}
            onChange={(e) => handleLevelChange(e.target.value)}
            aria-label="Select difficulty"
          >
            <option value="easy">Easy (5 cards)</option>
            <option value="medium">Medium (10 cards)</option>
            <option value="hard">Hard (15 cards)</option>
          </select>
        </label>
        <h1>Pokémon Memory Game</h1>
      </header>

      <section className="scoreboard">
        <div className="score-item">
          <span className="score-label">Current score</span>
          <span className="score-value">{score}</span>
        </div>
        <div className="score-item">
          <span className="score-label">Best score</span>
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
            {cards.map((card) => {
              const animationClass =
                animationStage === 'toPokeball'
                  ? 'to-pokeball'
                  : animationStage === 'fromPokeball'
                  ? 'from-pokeball'
                  : ''

              return (
                <CardTile
                  key={card.id}
                  card={card}
                  onClick={() => handleCardClick(card.id)}
                  animationClass={animationClass}
                />
              )
            })}
          </div>
        </section>
      )}

      {isGameOver && (
        <section className="game-over">
          <button className="reset-btn" onClick={resetGame}>
            {hasWon ? 'Play Again!' : 'Try Again'}
          </button>
        </section>
      )}
    </div>
  )
}

export default App
