import { useEffect, useState, type KeyboardEvent } from 'react'
import { AutoFitText } from './AutoFitText'

interface ProjectCardProps {
  title: string
  description: string
  imageUrl: string
  githubUrl?: string
  pageUrl?: string
  tags?: string[]
  visitLabel?: string
  codeLabel?: string
  variant?: 'project' | 'estudios'
}

export function ProjectCard({
  title,
  description,
  imageUrl,
  githubUrl,
  pageUrl,
  tags = [],
  visitLabel = 'Visit Site',
  codeLabel = 'GitHub Code',
  variant = 'project',
}: ProjectCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0)
  }, [])

  const handleClick = () => {
    if (isTouch) setIsOpen((prev) => !prev)
  }

  const handleMouseEnter = () => {
    if (!isTouch) setIsOpen(true)
  }

  const handleMouseLeave = () => {
    if (!isTouch) setIsOpen(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      setIsOpen((prev) => !prev)
    }
  }

  if (variant === 'estudios') {
    return (
      <div
        tabIndex={0}
        className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#1E352C] group transition-all duration-300"
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onKeyDown={handleKeyDown}
      >
        <img
          src={imageUrl}
          alt={title || 'Escuela Politécnica Nacional'}
          className={`w-full h-full object-cover transition duration-300 transform ${
            isOpen ? 'blur-sm scale-105' : ''
          }`}
        />
        <div
          className={`absolute inset-0 flex flex-col justify-center items-center bg-[#07120E]/90 transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src="/logoepn.svg" alt="EPN Logo" className="w-1/2 h-1/2 object-contain mb-4" />
          <div className="flex gap-2 justify-center">
            <a
              href={pageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-5 rounded-lg bg-[#10B981] text-[#07120E] text-sm font-semibold hover:bg-[#34D399] transition duration-200"
            >
              {visitLabel}
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col rounded-xl overflow-hidden bg-[#0F211B] border border-[#1E352C] hover:border-[#10B981]/60 transition-all duration-200">
      <div
        tabIndex={0}
        className="relative w-full aspect-video overflow-hidden group cursor-pointer"
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onKeyDown={handleKeyDown}
      >
        <img
          src={imageUrl}
          alt={title}
          className={`w-full h-full object-cover transition duration-300 transform ${
            isOpen ? 'blur-sm scale-105' : ''
          }`}
        />
        <div
          className={`absolute inset-0 bg-[#07120E]/95 border-b border-[#1E352C] flex flex-col justify-center items-center text-center px-4 transition-all duration-300 ${
            isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <p className="text-sm font-bold text-[#EDF2EE] mb-1.5">{title}</p>
          <AutoFitText className="text-xs text-[#9CB0A6] max-h-24 overflow-hidden" minSize={10}>
            {description}
          </AutoFitText>
          <div className="mt-3 flex gap-2 justify-center">
            {pageUrl && (
              <a
                href={pageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-3 rounded-lg bg-[#10B981] hover:bg-[#34D399] text-[#07120E] text-xs font-semibold transition"
                onClick={(e) => e.stopPropagation()}
              >
                {visitLabel}
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-3 rounded-lg bg-[#10B981] hover:bg-[#34D399] text-[#07120E] text-xs font-semibold transition"
                onClick={(e) => e.stopPropagation()}
              >
                {codeLabel}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2.5 flex-1 justify-between">
        <h3 className="text-sm font-semibold text-[#EDF2EE] truncate">{title}</h3>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#07120E] text-[#9CB0A6] border border-[#1E352C]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
