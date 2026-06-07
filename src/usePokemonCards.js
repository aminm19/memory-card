import { useState, useEffect } from 'react'

const usePokemonCards = (level) => {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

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

  const shuffle = (array) => {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
    }
    return newArray
  }

  const fetchPokemonCards = async () => {
    setLoading(true)
    setError(null)
    try {
      const cardCount = getCardCount()

      // Generate random Pokémon IDs (1-898 is gen 1-8)
      const randomIds = new Set()
      while (randomIds.size < cardCount) {
        randomIds.add(Math.floor(Math.random() * 898) + 1)
      }

      // Fetch individual Pokemon by random IDs
      const pokemonPromises = Array.from(randomIds).map((id) =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) => res.json())
      )

      const pokemonData = await Promise.all(pokemonPromises)

      // Extract needed data (already unique by ID)
      const cardsData = pokemonData.map((poke) => ({
        id: poke.id,
        name: poke.name,
        sprite: poke.sprites.front_default,
      }))

      // Shuffle and set
      const shuffledCards = shuffle(cardsData)
      setCards(shuffledCards)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching Pokemon:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPokemonCards()
  }, [level])

  const reshuffle = () => {
    setCards((prevCards) => shuffle(prevCards))
  }

  return { cards, loading, error, reshuffle }
}

export default usePokemonCards
