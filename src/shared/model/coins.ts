export interface Coin {
  symbol: string
  name: string
  priceUsd: number
  color: string
}

/** Approximate prices (USD). Not real-time. */
export const COINS: Coin[] = [
  { symbol: 'BTC', name: 'Bitcoin', priceUsd: 97000, color: '#f7931a' },
  { symbol: 'ETH', name: 'Ethereum', priceUsd: 2700, color: '#627eea' },
  { symbol: 'USDT', name: 'Tether', priceUsd: 1, color: '#26a17b' },
  { symbol: 'USDC', name: 'USD Coin', priceUsd: 1, color: '#2775ca' },
  { symbol: 'BNB', name: 'BNB', priceUsd: 680, color: '#f3ba2f' },
  { symbol: 'SOL', name: 'Solana', priceUsd: 195, color: '#9945ff' },
  { symbol: 'XRP', name: 'Ripple', priceUsd: 2.5, color: '#00aae4' },
  { symbol: 'ADA', name: 'Cardano', priceUsd: 0.75, color: '#0033ad' },
  { symbol: 'DOGE', name: 'Dogecoin', priceUsd: 0.25, color: '#c2a633' },
  { symbol: 'TON', name: 'Toncoin', priceUsd: 3.5, color: '#0098ea' },
  { symbol: 'TRX', name: 'TRON', priceUsd: 0.25, color: '#ef0027' },
  { symbol: 'DOT', name: 'Polkadot', priceUsd: 7, color: '#e6007a' },
  { symbol: 'LTC', name: 'Litecoin', priceUsd: 125, color: '#bfbbbb' },
  { symbol: 'AVAX', name: 'Avalanche', priceUsd: 35, color: '#e84142' },
]

export function getCoin(symbol: string): Coin | undefined {
  return COINS.find(c => c.symbol === symbol)
}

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
