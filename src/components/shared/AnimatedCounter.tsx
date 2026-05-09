'use client'

import { useState, useEffect, useRef } from 'react'
import { easeOutQuart } from '@/lib/utils'

interface Props {
  end: number
  duration?: number
  suffix?: string
  trigger?: boolean
}

export default function AnimatedCounter({ end, duration = 2000, suffix = '', trigger = true }: Props) {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number>(0)
  const startTimeRef = useRef<number | null>(null)

  useEffect(() => {
    if (!trigger) return

    startTimeRef.current = null
    setCount(0)

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) startTimeRef.current = timestamp
      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutQuart(progress)
      setCount(Math.floor(eased * end))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [end, duration, trigger])

  return (
    <span>
      {count.toLocaleString('fr-FR')}
      {suffix}
    </span>
  )
}
