import type { FC } from 'react'

import s from './CoinSelect.module.scss'

interface CoinSelectProps {
  coin: string
  onClick?: () => void
}

const ChevronUpDown: FC = () => (
  <svg
    width="10"
    height="16"
    viewBox="0 0 10 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M5 1L8.5 5.5H1.5L5 1Z" fill="currentColor" />
    <path d="M5 15L1.5 10.5H8.5L5 15Z" fill="currentColor" />
  </svg>
)

export const CoinSelect: FC<CoinSelectProps> = ({ coin, onClick }) => (
  <button type="button" className={s.root} onClick={onClick}>
    <span className={s.label}>{coin}</span>
    <span className={s.chevron}>
      <ChevronUpDown />
    </span>
  </button>
)
