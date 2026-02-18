import type { FC, ReactNode } from 'react'

import { RoundButton } from '@/shared/ui/round-button'

import s from './Numpad.module.scss'

const UnitsIcon: FC = () => (
  <svg
    width="24"
    height="31"
    viewBox="0 0 20 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="1" y="1" width="18" height="24" rx="3.5" fill="currentColor" />
    <rect x="3.5" y="4" width="13" height="4.5" rx="1.2" fill="#333333" />
    <rect x="3.5" y="11" width="3" height="3" rx="0.7" fill="#333333" />
    <rect x="8.5" y="11" width="3" height="3" rx="0.7" fill="#333333" />
    <rect x="13.5" y="11" width="3" height="3" rx="0.7" fill="#333333" />
    <rect x="3.5" y="15.5" width="3" height="3" rx="0.7" fill="#333333" />
    <rect x="8.5" y="15.5" width="3" height="3" rx="0.7" fill="#333333" />
    <rect x="13.5" y="15.5" width="3" height="3" rx="0.7" fill="#333333" />
    <rect x="3.5" y="20" width="3" height="3" rx="0.7" fill="#333333" />
    <rect x="8.5" y="20" width="3" height="3" rx="0.7" fill="#333333" />
    <rect x="13.5" y="20" width="3" height="3" rx="0.7" fill="#333333" />
  </svg>
)

const BackspaceIcon: FC = () => (
  <svg
    width="24"
    height="18"
    viewBox="0 0 24 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.4 1H20c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H8.4c-.84 0-1.64-.36-2.2-.98L.8 10.52c-.86-.98-.86-2.46 0-3.44L6.2 1.58C6.76.96 7.56.6 8.4.6V1Zm2.3 4.3a1 1 0 0 0-1.41 0 1 1 0 0 0 0 1.41L11.58 9l-2.29 2.29a1 1 0 1 0 1.41 1.41L13 10.41l2.29 2.29a1 1 0 0 0 1.41-1.41L14.41 9l2.29-2.29a1 1 0 0 0-1.41-1.41L13 7.59 10.7 5.3Z"
      fill="currentColor"
    />
  </svg>
)

interface KeyConfig {
  id: string
  label: ReactNode
  variant?: 'primary' | 'secondary' | 'operation'
}

const KEYS: KeyConfig[] = [
  { id: 'backspace', label: <BackspaceIcon />, variant: 'secondary' },
  { id: 'AC', label: 'AC', variant: 'secondary' },
  { id: '%', label: '%', variant: 'secondary' },
  { id: '÷', label: '÷', variant: 'operation' },

  { id: '7', label: '7' },
  { id: '8', label: '8' },
  { id: '9', label: '9' },
  { id: '×', label: '×', variant: 'operation' },

  { id: '4', label: '4' },
  { id: '5', label: '5' },
  { id: '6', label: '6' },
  { id: '−', label: '−', variant: 'operation' },

  { id: '1', label: '1' },
  { id: '2', label: '2' },
  { id: '3', label: '3' },
  { id: '+', label: '+', variant: 'operation' },

  { id: 'units', label: <UnitsIcon /> },
  { id: '0', label: '0' },
  { id: ',', label: ',' },
  { id: '=', label: '=', variant: 'operation' },
]

interface NumpadProps {
  activeOperation: string | null
  clearLabel: string
  onKeyPress: (key: string) => void
}

export const Numpad: FC<NumpadProps> = ({
  activeOperation,
  clearLabel,
  onKeyPress,
}) => (
  <div className={s.root}>
    {KEYS.map(key => (
      <RoundButton
        key={key.id}
        variant={key.variant}
        active={key.id === activeOperation}
        onClick={() => onKeyPress(key.id)}
      >
        {key.id === 'AC' ? clearLabel : key.label}
      </RoundButton>
    ))}
  </div>
)
