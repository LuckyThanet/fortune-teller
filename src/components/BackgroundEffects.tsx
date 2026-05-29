import mysticalLibraryBackgroundImage from "../assets/mysticalLibraryBackground.png"

export function BackgroundEffects() {
    return (
        <div className="pointer-events-none fixed inset-0 z-0">
            <img alt="Mystical Library Interior" className="absolute inset-0 h-full w-full object-cover object-center opacity-40" src={mysticalLibraryBackgroundImage} />
            <div className="absolute inset-0 bg-radial-vignette" />
            <div className="smoke-overlay animate-smoke-drift" />
            <div className="absolute inset-0 z-10 overflow-hidden">
                {Array.from({ length: 9 }, (_, index) => ({ id: `particle-${index + 1}` })).map((particle) => (
                    <span key={particle.id} className="particle" />
                ))}
            </div>
        </div>
    )
}
