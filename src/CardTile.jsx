import './CardTile.css'
import pokeballImg from './assets/pokeball.png'

function CardTile({ card, onClick, animationClass }) {
  return (
    <button
      className={`card-tile ${animationClass}`}
      onClick={onClick}
      aria-label={`Pokémon card: ${card.name}`}
    >
      <img className="pokeball-overlay" src={pokeballImg} alt="" aria-hidden="true" />
      <div className="card-inner">
        {card.sprite ? (
          <div className="card-sprite">
            <img src={card.sprite} alt={card.name} />
          </div>
        ) : (
          <div className="card-placeholder">
            <span className="placeholder-text">{card.name}</span>
          </div>
        )}

        <div className="card-name">{card.name}</div>
      </div>
    </button>
  )
}

export default CardTile
