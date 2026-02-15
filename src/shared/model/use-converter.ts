import { useReducer, useState, useCallback, useMemo } from 'react'

import { convert, formatAmount } from './coins'

type PickerTarget = 'from' | 'to' | null

const MAX_INPUT_LENGTH = 12

/* ── Calculator state ─────────────────────────────────── */

interface CalcState {
  display: string
  prevValue: number | null
  operation: string | null
  /** Saved for repeated "=" presses (iPhone behaviour). */
  lastOperand: number | null
  lastOperation: string | null
  shouldReplace: boolean
}

const initialCalcState: CalcState = {
  display: '0',
  prevValue: null,
  operation: null,
  lastOperand: null,
  lastOperation: null,
  shouldReplace: false,
}

function safe(n: number): number {
  return isFinite(n) ? n : 0
}

function evaluate(a: number, op: string, b: number): number {
  switch (op) {
    case '+':
      return a + b
    case '−':
      return a - b
    case '×':
      return a * b
    case '÷':
      return b !== 0 ? a / b : 0
    default:
      return b
  }
}

function calcReducer(state: CalcState, key: string): CalcState {
  const {
    display,
    prevValue,
    operation,
    lastOperand,
    lastOperation,
    shouldReplace,
  } = state

  /* ── Digits ───────────────────────────────────────── */
  if (/^[0-9]$/.test(key)) {
    if (shouldReplace) {
      return {
        ...state,
        display: key,
        shouldReplace: false,
        lastOperand: null,
        lastOperation: null,
      }
    }
    const digits = display.replace(/[-.]/g, '')
    if (digits.length >= MAX_INPUT_LENGTH) return state
    return { ...state, display: display === '0' ? key : display + key }
  }

  /* ── Decimal ──────────────────────────────────────── */
  if (key === ',') {
    if (shouldReplace) {
      return {
        ...state,
        display: '0.',
        shouldReplace: false,
        lastOperand: null,
        lastOperation: null,
      }
    }
    if (display.includes('.')) return state
    return { ...state, display: display + '.' }
  }

  /* ── Backspace ────────────────────────────────────── */
  if (key === 'backspace') {
    if (shouldReplace) {
      return { ...state, display: '0', shouldReplace: false }
    }
    if (display.length <= 1 || display === '0') {
      return { ...state, display: '0' }
    }
    const next = display.slice(0, -1)
    return {
      ...state,
      display: next === '-' || next === '' ? '0' : next,
    }
  }

  /* ── Clear (AC / C) ──────────────────────────────── */
  if (key === 'AC') {
    // First press → clear display only (C).  Second press → full reset (AC).
    if (display !== '0' && !shouldReplace) {
      return { ...state, display: '0' }
    }
    return { ...initialCalcState }
  }

  /* ── Toggle sign ──────────────────────────────────── */
  if (key === '⁺⁄₋') {
    if (display === '0') return state
    return {
      ...state,
      display: display.startsWith('-') ? display.slice(1) : '-' + display,
    }
  }

  /* ── Percent (context-aware, like iPhone) ─────────── */
  if (key === '%') {
    const current = parseFloat(display) || 0
    // 100 + 25% → 25  (percentage of prevValue for +/−)
    if (
      prevValue !== null &&
      operation &&
      (operation === '+' || operation === '−')
    ) {
      const pct = prevValue * (current / 100)
      return { ...state, display: String(safe(pct)) }
    }
    // Otherwise just divide by 100
    return { ...state, display: String(safe(current / 100)) }
  }

  /* ── Operations ÷ × − + ──────────────────────────── */
  if (['+', '−', '×', '÷'].includes(key)) {
    const current = parseFloat(display) || 0

    // Chain: evaluate pending operation first
    if (prevValue !== null && operation && !shouldReplace) {
      const result = safe(evaluate(prevValue, operation, current))
      return {
        ...state,
        display: String(result),
        prevValue: result,
        operation: key,
        lastOperand: null,
        lastOperation: null,
        shouldReplace: true,
      }
    }

    // New operation or switching operator (keep prevValue if already set)
    return {
      ...state,
      prevValue: shouldReplace && prevValue !== null ? prevValue : current,
      operation: key,
      lastOperand: null,
      lastOperation: null,
      shouldReplace: true,
    }
  }

  /* ── Equals ───────────────────────────────────────── */
  if (key === '=') {
    const current = parseFloat(display) || 0

    // Normal: evaluate pending operation
    if (prevValue !== null && operation) {
      const result = safe(evaluate(prevValue, operation, current))
      return {
        ...state,
        display: String(result),
        prevValue: null,
        operation: null,
        lastOperand: current,
        lastOperation: operation,
        shouldReplace: true,
      }
    }

    // Repeat: press "=" again → reuse last operand & operation
    if (lastOperand !== null && lastOperation) {
      const result = safe(evaluate(current, lastOperation, lastOperand))
      return {
        ...state,
        display: String(result),
        shouldReplace: true,
      }
    }

    return state
  }

  return state
}

/* ── Hook ──────────────────────────────────────────── */

export function useConverter() {
  const [calc, dispatch] = useReducer(calcReducer, initialCalcState)
  const [fromCoin, setFromCoin] = useState('BTC')
  const [toCoin, setToCoin] = useState('ETH')
  const [pickerTarget, setPickerTarget] = useState<PickerTarget>(null)

  const numericValue = useMemo(
    () => parseFloat(calc.display) || 0,
    [calc.display]
  )

  const converted = useMemo(
    () => formatAmount(convert(numericValue, fromCoin, toCoin)),
    [numericValue, fromCoin, toCoin]
  )

  // "C" while there's something to clear, "AC" when already clean
  const clearLabel = useMemo(() => {
    if (calc.display !== '0' && !calc.shouldReplace) return 'C'
    if (calc.prevValue !== null) return 'C'
    return 'AC'
  }, [calc.display, calc.shouldReplace, calc.prevValue])

  const handleKey = useCallback((key: string) => dispatch(key), [])

  const swap = useCallback(() => {
    setFromCoin(toCoin)
    setToCoin(fromCoin)
  }, [fromCoin, toCoin])

  const selectCoin = useCallback(
    (symbol: string) => {
      if (pickerTarget === 'from') {
        if (symbol === toCoin) setToCoin(fromCoin)
        setFromCoin(symbol)
      } else if (pickerTarget === 'to') {
        if (symbol === fromCoin) setFromCoin(toCoin)
        setToCoin(symbol)
      }
      setPickerTarget(null)
    },
    [pickerTarget, fromCoin, toCoin]
  )

  const closePicker = useCallback(() => setPickerTarget(null), [])

  return {
    fromCoin,
    toCoin,
    display: calc.display,
    converted,
    operation: calc.operation,
    clearLabel,
    pickerTarget,
    handleKey,
    swap,
    openPicker: setPickerTarget,
    selectCoin,
    closePicker,
  }
}
