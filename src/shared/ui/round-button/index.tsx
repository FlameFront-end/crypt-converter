import type { FC, ReactNode } from 'react'

import s from './RoundButton.module.scss'

type Variant = 'primary' | 'secondary' | 'operation'

interface RoundButtonProps {
  children: ReactNode
  variant?: Variant
  active?: boolean
  onClick?: () => void
}

export const RoundButton: FC<RoundButtonProps> = ({
  children,
  variant = 'primary',
  active = false,
  onClick,
}) => (
  <button
    type="button"
    className={`${s.button} ${s[variant]} ${active ? s.active : ''}`}
    onClick={onClick}
  >
    {children}
  </button>
)
