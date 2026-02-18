import type { FC } from 'react'

import { useConverter } from '@/shared/model/use-converter'
import { ConverterDisplay } from '@/shared/ui/converter-display'
import { Numpad } from '@/shared/ui/numpad'
import { CoinPicker } from '@/shared/ui/coin-picker'

import s from './HomeScreen.module.scss'

export const HomeScreen: FC = () => {
  const {
    fromCoin,
    toCoin,
    display,
    converted,
    operation,
    clearLabel,
    pickerTarget,
    handleKey,
    swap,
    openPicker,
    selectCoin,
    closePicker,
  } = useConverter()

  const selectedForPicker = pickerTarget === 'from' ? fromCoin : toCoin

  const onKeyPress = (key: string) => {
    if (key === 'units') {
      openPicker('from')
      return
    }
    handleKey(key)
  }

  return (
    <div className={s.root}>
      <ConverterDisplay
        fromAmount={display}
        toAmount={converted}
        fromCoin={fromCoin}
        toCoin={toCoin}
        onSwap={swap}
        onFromCoinClick={() => openPicker('from')}
        onToCoinClick={() => openPicker('to')}
      />

      <Numpad
        activeOperation={operation}
        clearLabel={clearLabel}
        onKeyPress={onKeyPress}
      />

      {pickerTarget && (
        <CoinPicker
          selected={selectedForPicker}
          onSelect={selectCoin}
          onClose={closePicker}
        />
      )}
    </div>
  )
}
