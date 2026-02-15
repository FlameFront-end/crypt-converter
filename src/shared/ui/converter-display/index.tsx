import type { FC } from 'react'

import { CoinSelect } from '@/shared/ui/coin-select'

import s from './ConverterDisplay.module.scss'

interface ConverterDisplayProps {
  fromAmount: string
  toAmount: string
  fromCoin: string
  toCoin: string
  onSwap: () => void
  onFromCoinClick: () => void
  onToCoinClick: () => void
}

function autoFontSize(
  text: string,
  base: number,
  fitChars: number,
  min: number = 16
): number {
  if (text.length <= fitChars) return base
  return Math.max(min, Math.round(base * (fitChars / text.length)))
}

const SwapIcon: FC = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.5 15V5M6.5 5L3.5 8M6.5 5L9.5 8M13.5 5v10M13.5 15l-3-3M13.5 15l3-3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const ConverterDisplay: FC<ConverterDisplayProps> = ({
  fromAmount,
  toAmount,
  fromCoin,
  toCoin,
  onSwap,
  onFromCoinClick,
  onToCoinClick,
}) => (
  <div className={s.root}>
    <div className={s.row}>
      <span
        className={`${s.amount} ${s.from}`}
        style={{ fontSize: autoFontSize(fromAmount, 40, 10) }}
      >
        {fromAmount}
      </span>
      <CoinSelect coin={fromCoin} onClick={onFromCoinClick} />
    </div>

    <div className={s.separator}>
      <button type="button" className={s.swapButton} onClick={onSwap}>
        <SwapIcon />
      </button>
      <div className={s.line} />
    </div>

    <div className={s.row}>
      <span
        className={`${s.amount} ${s.to}`}
        style={{ fontSize: autoFontSize(toAmount, 56, 8) }}
      >
        {toAmount}
      </span>
      <CoinSelect coin={toCoin} onClick={onToCoinClick} />
    </div>
  </div>
)
