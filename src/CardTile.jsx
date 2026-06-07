import './CardTile.css'

function CardTile({ card, onClick, isSelected }) {
  return (
    <button
      className={`card-tile ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
      aria-label={`Pokémon card: ${card.name}`}
    >
      <div className="card-inner">
        <div className="card-front">
          <span className="card-icon">?</span>
        </div>
        {card.sprite ? (
          <div className="card-sprite">
            <img src={card.sprite} alt={card.name} />
          </div>
        ) : (
          <div className="card-placeholder">
            <span className="placeholder-text">{card.name}</span>
          </div>
        )}
      </div>
    </button>
  )
}

export default CardTile
