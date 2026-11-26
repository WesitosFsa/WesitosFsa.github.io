import { useEffect, useRef, useState, type ReactNode } from 'react'

interface AutoFitTextProps {
  children: ReactNode
  className?: string
  minSize?: number
}

export function AutoFitText({ children, className, minSize = 12 }: AutoFitTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [fontSize, setFontSize] = useState<number | undefined>(undefined)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const computed = window.getComputedStyle(el)
    let currentSize = parseFloat(computed.fontSize) || 16
    const scaleFactor = 0.95
    let iterations = 0

    const fits = () => el.scrollHeight <= el.clientHeight + 1

    el.style.fontSize = `${currentSize}px`
    while (!fits() && currentSize > minSize && iterations < 30) {
      currentSize = Math.max(minSize, Math.floor(currentSize * scaleFactor))
      el.style.fontSize = `${currentSize}px`
      iterations += 1
    }
    setFontSize(currentSize)
  }, [children, minSize])

  return (
    <p ref={ref} className={className} style={fontSize ? { fontSize: `${fontSize}px` } : undefined}>
      {children}
    </p>
  )
}
