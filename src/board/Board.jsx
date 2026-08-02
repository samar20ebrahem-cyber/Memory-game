import Data from '../data/cards.js'
import './Board.css'
import Card from '../Card/Card.jsx'
import { useState } from 'react'
function Board() {
    const [selectedCards, setSelectedCards] = useState([])
    const handleCardClick = (id) => {
        setSelectedCards([...selectedCards, id])
    }
    return (
        <>

            <div className="board">
                {Data.map((card) => (
                    <Card key={card.id}
                        emoji={card.emoji}
                        onCardClick={handleCardClick}
                        id={card.id}
                        open={selectedCards.includes(card.id)}
                    />
                ))}
            </div>
        </>
    )
}
export default Board