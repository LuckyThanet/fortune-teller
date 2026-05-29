import { useState } from 'react'

import glowingPurpleCrystalBallImage  from '../assets/glowingPurpleCrystalBall.png'
import ornateGoldCandelabraImage from '../assets/ornateGoldCandelabra.png'

export function CrystalBall() {
    const [isHovered, setIsHovered] = useState(false)

    return (
        <section className="relative my-8 flex w-full grow items-center justify-center">
            <div className="hidden w-1/4 max-w-50 md:block">
                <img
                    alt="Ornate Gold Candelabra"
                    className="h-auto w-full object-contain drop-shadow-[0_0_20px_rgba(255,200,100,0.3)]"
                    src={ornateGoldCandelabraImage}
                />
            </div>

            <div className="relative z-30 flex w-2/3 max-w-md items-center justify-center sm:w-1/2 md:w-1/3">
                <img
                    alt="Glowing Purple Crystal Ball"
                    className={`h-auto w-full cursor-pointer object-contain transition-transform duration-500 ${isHovered ? 'scale-105 animate-pulse-glow' : 'animate-pulse-glow'}`}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    src={glowingPurpleCrystalBallImage}
                />
            </div>

            <div className="hidden w-1/4 max-w-50 scale-x-[-1] md:block">
                <img
                    alt="Ornate Gold Candelabra"
                    className="h-auto w-full object-contain drop-shadow-[0_0_20px_rgba(255,200,100,0.3)]"
                    src={ornateGoldCandelabraImage}
                />
            </div>
        </section>
    )
}
