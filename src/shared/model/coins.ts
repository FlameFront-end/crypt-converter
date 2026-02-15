export interface Coin {
  symbol: string
  name: string
  priceUsd: number
}

/** Approximate prices (USD). Not real-time. */
export const COINS: Coin[] = [
  { symbol: 'BTC', name: 'Bitcoin', priceUsd: 97000 },
  { symbol: 'ETH', name: 'Ethereum', priceUsd: 2700 },
  { symbol: 'USDT', name: 'Tether', priceUsd: 1 },
  { symbol: 'USDC', name: 'USD Coin', priceUsd: 1 },
  { symbol: 'BNB', name: 'BNB', priceUsd: 680 },
  { symbol: 'SOL', name: 'Solana', priceUsd: 195 },
  { symbol: 'XRP', name: 'Ripple', priceUsd: 2.5 },
  { symbol: 'ADA', name: 'Cardano', priceUsd: 0.75 },
  { symbol: 'DOGE', name: 'Dogecoin', priceUsd: 0.25 },
  { symbol: 'TON', name: 'Toncoin', priceUsd: 3.5 },
  { symbol: 'TRX', name: 'TRON', priceUsd: 0.25 },
  { symbol: 'DOT', name: 'Polkadot', priceUsd: 7 },
  { symbol: 'LTC', name: 'Litecoin', priceUsd: 125 },
  { symbol: 'AVAX', name: 'Avalanche', priceUsd: 35 },
]

export function convert(amount: number, from: string, to: string): number {
  if (from === to) return amount
  const fromCoin = COINS.find(c => c.symbol === from)
  const toCoin = COINS.find(c => c.symbol === to)
  if (!fromCoin || !toCoin || toCoin.priceUsd === 0) return 0
  return (amount * fromCoin.priceUsd) / toCoin.priceUsd
}

export function formatAmount(value: number): string {
  if (!isFinite(value) || isNaN(value)) return '0'
  if (value === 0) return '0'

  const abs = Math.abs(value)

  if (abs >= 1_000) {
    return parseFloat(value.toFixed(2)).toString()
  }
  if (abs >= 1) {
    return parseFloat(value.toFixed(4)).toString()
  }
  return parseFloat(value.toFixed(8)).toString()
}
