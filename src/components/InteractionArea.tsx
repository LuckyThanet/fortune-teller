import { useMemo, useState } from 'react'

import { topicTags } from './constants'

export function InteractionArea() {
    const [question, setQuestion] = useState('')
    const [activeTag, setActiveTag] = useState<string | null>(null)
    const [hoveredTag, setHoveredTag] = useState<string | null>(null)

    const displayedHint = useMemo(() => {
        if (question.trim()) return question
        if (activeTag) return `หัวข้อที่เลือก: ${activeTag}`
        if (hoveredTag) return `กำลังสนใจ: ${hoveredTag}`
        return 'พิมพ์คำถามของคุณ... (ไม่บังคับ)'
    }, [activeTag, hoveredTag, question])

    return (
        <section className="relative z-40 flex w-full max-w-3xl flex-col items-center space-y-6 pb-20">
            <div className="group relative w-full">
                <div className="absolute -inset-0.5 rounded-lg bg-linear-to-r from-mystic-gold to-purple-600 opacity-30 blur transition duration-500 group-hover:opacity-60" />
                <input
                    aria-label="Question input"
                    className="input-panel relative w-full text-center text-lg text-white placeholder-gray-400"
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder={displayedHint}
                    value={question}
                />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
                {topicTags.map((tag) => {
                    const isHovered = hoveredTag === tag
                    const isActive = activeTag === tag

                    return (
                        <button
                            key={tag}
                            className={`cursor-pointer tag-pill ${isActive ? 'tag-pill--active' : ''} ${isHovered ? 'tag-pill--hovered' : ''}`}
                            onClick={() => {
                                setActiveTag(tag)
                                setQuestion((currentValue) => (currentValue.trim() ? currentValue : tag))
                            }}
                            onMouseEnter={() => setHoveredTag(tag)}
                            onMouseLeave={() => setHoveredTag(null)}
                            type="button"
                        >
                            {tag}
                        </button>
                    )
                })}
            </div>

            <div className="mt-4 flex w-full gap-6 md:w-auto">
                <button className="action-button action-button--primary flex-1 md:flex-none " type="button">
                    เริ่มเลือกไพ่
                </button>
                <button className="action-button action-button--secondary flex-1 md:flex-none" type="button">
                    ข้าม
                </button>
            </div>
        </section>
    )
}
