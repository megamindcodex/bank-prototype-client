// Hardcoded exchange rates and coin metadata for the crypto deposit flow.
// TODO: replace with live rates + real deposit-address generation once Tatum is integrated.
export const mockCryptoCurrencies = [
  { symbol: 'ETH', name: 'Ethereum', price: 3500, decimals: 5, color: '#627eea' },
  { symbol: 'BNB', name: 'BNB', price: 580, decimals: 4, color: '#f0b90b' },
  { symbol: 'USDT', name: 'Tether', price: 1, decimals: 2, color: '#26a17b' },
  { symbol: 'USDC', name: 'USD Coin', price: 1, decimals: 2, color: '#2775ca' },
]
