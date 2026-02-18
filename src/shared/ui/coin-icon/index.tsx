import type { FC } from 'react'

import { getCoin } from '@/shared/model/coins'

import s from './CoinIcon.module.scss'

interface CoinIconProps {
  symbol: string
  size?: 'sm' | 'md'
}

export const CoinIcon: FC<CoinIconProps> = ({ symbol, size = 'md' }) => {
  const coin = getCoin(symbol)
  const bg = coin?.color ?? '#555'

  return (
    <div className={`${s.root} ${s[size]}`} style={{ backgroundColor: bg }}>
      {symbol.slice(0, 3)}
    </div>
  )
}
