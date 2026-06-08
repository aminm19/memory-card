import { useState, useEffect, useCallback } from 'react'

const shuffle = (array) => {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

const usePokemonCards = (level) => {
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchPokemonCards = useCallback(async () => {
    setLoading(true)
    setError(null)

    const cardCount = level === 'easy' ? 5 : level === 'medium' ? 10 : 15

    try {
      const randomIds = new Set()
      while (randomIds.size < cardCount) {
        randomIds.add(Math.floor(Math.random() * 898) + 1)
      }

      const pokemonPromises = Array.from(randomIds).map((id) =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) => res.json())
      )

      const pokemonData = await Promise.all(pokemonPromises)

      const cardsData = pokemonData.map((poke) => ({
        id: poke.id,
        name: poke.name,
        sprite: poke.sprites.front_default,
      }))

      setCards(shuffle(cardsData))
    } catch (err) {
      setError(err.message)
      console.error('Error fetching Pokemon:', err)
    } finally {
      setLoading(false)
    }
  }, [level])

  useEffect(() => {
    fetchPokemonCards()
  }, [fetchPokemonCards])

  const reshuffle = () => {
    setCards((prevCards) => shuffle(prevCards))
  }

  const refetchCards = () => {
    fetchPokemonCards()
  }

  return { cards, loading, error, reshuffle, refetchCards }
}

export default usePokemonCards
