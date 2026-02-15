import type { FC } from 'react'

import { COINS } from '@/shared/model/coins'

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
}) => (
  <div className={s.overlay} onClick={onClose}>
    <div className={s.sheet} onClick={e => e.stopPropagation()}>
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
            <span className={s.symbol}>{coin.symbol}</span>
            <span className={s.name}>{coin.name}</span>
            {coin.symbol === selected && <span className={s.check}>✓</span>}
          </button>
        ))}
      </div>
    </div>
  </div>
)
