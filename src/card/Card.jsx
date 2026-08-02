import "./Card.css"
function Card({ id, emoji, open, onCardClick }) {
    return (
        <div
            className="card"
            onClick={() => onCardClick(id)}
        >
            {open ? emoji : '❓'}
        </div>
    )
}

export default Card;