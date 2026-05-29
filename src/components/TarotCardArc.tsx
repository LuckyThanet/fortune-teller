import { tarotCards } from './constants'
import tarotCardBackPatternImage from '../assets/tarotCardBack.png'


export function TarotCardArc() {
    return (
        <footer className="pointer-events-none fixed bottom-0 left-0 z-50 w-full overflow-hidden pb-4">
            <div className="flex w-full justify-center pointer-events-auto">
                <div className="tarot-arc">
                    {tarotCards.map((card) => (
                        <img key={card.id} alt={card.title} className="tarot-card" src={tarotCardBackPatternImage} />
                    ))}
                </div>
            </div>
        </footer>
    )
}
