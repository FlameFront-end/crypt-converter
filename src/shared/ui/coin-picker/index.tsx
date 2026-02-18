import { useEffect, useRef, useState, type FC } from 'react'

import { COINS } from '@/shared/model/coins'
import { CoinIcon } from '@/shared/ui/coin-icon'

import s from './CoinPicker.module.scss'

interface CoinPickerProps {
  selected: string
  onSelect: (symbol: string) => void
  onClose: () => void
}

export const CoinPicker: FC<CoinPickerProps> = ({
  selected,
  onSelect,
  onClose,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null)
  const dragStartRef = useRef<number | null>(null)
  const [translateY, setTranslateY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsVisible(true)
    })
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement
    const isHandle = target.closest(`.${s.handle}`)
    const isHeader = target.closest(`.${s.header}`)
    
    if (!isHandle && !isHeader) {
      return
    }
    
    dragStartRef.current = e.touches[0].clientY
    setIsDragging(true)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (dragStartRef.current === null || !isDragging) return

    const currentY = e.touches[0].clientY
    const deltaY = currentY - dragStartRef.current

    if (deltaY > 0) {
      setTranslateY(deltaY)
      e.preventDefault()
    }
  }

  const handleTouchEnd = () => {
    if (dragStartRef.current === null) return

    const threshold = 100
    const shouldClose = translateY > threshold

    if (shouldClose) {
      onClose()
    } else {
      setTranslateY(0)
    }

    dragStartRef.current = null
    setIsDragging(false)
  }

  const baseOpacity = isVisible ? 0.6 : 0
  const finalOverlayOpacity = Math.max(0, baseOpacity - translateY / 500)

  const getTransform = () => {
    if (translateY > 0) {
      return `translateY(${translateY}px)`
    }
    return isVisible ? 'translateY(0)' : 'translateY(100%)'
  }

  const getTransition = () => {
    if (isDragging) return 'none'
    return 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1)'
  }

  return (
    <div
      className={`${s.overlay} ${isVisible ? s.visible : ''}`}
      onClick={onClose}
      style={{
        backgroundColor: `rgba(0, 0, 0, ${finalOverlayOpacity})`,
        transition: isDragging ? 'none' : 'background-color 0.3s ease-out',
      }}
    >
      <div
        ref={sheetRef}
        className={`${s.sheet} ${isDragging ? s.dragging : ''}`}
        onClick={e => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          transform: getTransform(),
          transition: getTransition(),
        }}
      >
        <div className={s.handle}>
          <div className={s.handleBar} />
        </div>

        <div className={s.header}>
          <span className={s.title}>Select coin</span>
        </div>

        <div className={s.list}>
          {COINS.map(coin => (
            <button
              key={coin.symbol}
              type="button"
              className={`${s.item} ${coin.symbol === selected ? s.active : ''}`}
              onClick={() => onSelect(coin.symbol)}
            >
              <CoinIcon symbol={coin.symbol} />
              <div className={s.info}>
                <span className={s.name}>{coin.name}</span>
                <span className={s.symbol}>{coin.symbol}</span>
              </div>
              {coin.symbol === selected && <span className={s.check}>✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
