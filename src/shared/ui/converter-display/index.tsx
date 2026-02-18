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
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8 21V7M8 7L4 11M8 7l4 4M20 7v14M20 21l-4-4M20 21l4-4"
      stroke="currentColor"
      strokeWidth="2"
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
        style={{ fontSize: autoFontSize(fromAmount, 48, 9) }}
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
        style={{ fontSize: autoFontSize(toAmount, 64, 7) }}
      >
        {toAmount}
      </span>
      <CoinSelect coin={toCoin} onClick={onToCoinClick} />
    </div>
  </div>
)
