import React, { useState, useEffect } from 'react'
import Card from './Card'
import { TrendingUp, TrendingDown, DollarSign, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts'

const Dashboard = () => {
  const [marketData, setMarketData] = useState([])
  const [portfolioData, setPortfolioData] = useState([])
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMarketData([
        { time: '00:00', btc: 42000, eth: 2500 },
        { time: '04:00', btc: 42500, eth: 2520 },
        { time: '08:00', btc: 41800, eth: 2480 },
        { time: '12:00', btc: 43200, eth: 2600 },
        { time: '16:00', btc: 43800, eth: 2650 },
        { time: '20:00', btc: 44200, eth: 2700 },
        { time: '24:00', btc: 44500, eth: 2720 }
      ])

      setPortfolioData([
        { time: '1d', value: 15000 },
        { time: '2d', value: 15200 },
        { time: '3d', value: 14800 },
        { time: '4d', value: 16200 },
        { time: '5d', value: 16800 },
        { time: '6d', value: 17200 },
        { time: '7d', value: 17535 }
      ])

      setLoading(false)
    }, 1000)
  }, [])

  const topCryptos = [
    { symbol: 'BTC', name: 'Bitcoin', price: 44500, change: 2.34, changePercent: 5.55 },
    { symbol: 'ETH', name: 'Ethereum', price: 2720, change: -45.2, changePercent: -1.63 },
    { symbol: 'BNB', name: 'BNB', price: 315.4, change: 12.8, changePercent: 4.23 },
    { symbol: 'ADA', name: 'Cardano', price: 0.485, change: 0.023, changePercent: 4.97 }
  ]

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-surface h-24 rounded-lg"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface h-64 rounded-lg"></div>
          <div className="bg-surface h-64 rounded-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Portfolio Value</p>
              <p className="text-2xl font-bold text-text-primary">$17,535</p>
              <p className="text-sm text-accent flex items-center">
                <ArrowUpRight className="w-4 h-4 mr-1" />
                +2.34% (24h)
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">24h Change</p>
              <p className="text-2xl font-bold text-accent">+$412</p>
              <p className="text-sm text-text-secondary">vs yesterday</p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Active Alerts</p>
              <p className="text-2xl font-bold text-text-primary">5</p>
              <p className="text-sm text-text-secondary">2 triggered today</p>
            </div>
            <Activity className="w-8 h-8 text-primary" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary">Market Cap</p>
              <p className="text-2xl font-bold text-text-primary">$1.7T</p>
              <p className="text-sm text-red-400 flex items-center">
                <ArrowDownRight className="w-4 h-4 mr-1" />
                -1.2% (24h)
              </p>
            </div>
            <TrendingDown className="w-8 h-8 text-red-400" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Chart */}
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Portfolio Performance</h3>
            <p className="text-sm text-text-secondary">Last 7 days</p>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioData}>
                <defs>
                  <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(130, 70%, 45%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(130, 70%, 45%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" axisLine={false} tickLine={false} className="text-xs text-text-secondary" />
                <YAxis hide />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(130, 70%, 45%)" 
                  fillOpacity={1} 
                  fill="url(#portfolioGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Market Chart */}
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Market Overview</h3>
            <p className="text-sm text-text-secondary">BTC & ETH (24h)</p>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={marketData}>
                <XAxis dataKey="time" axisLine={false} tickLine={false} className="text-xs text-text-secondary" />
                <YAxis hide />
                <Line 
                  type="monotone" 
                  dataKey="btc" 
                  stroke="hsl(130, 70%, 45%)" 
                  strokeWidth={2}
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="eth" 
                  stroke="hsl(210, 100%, 50%)" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Top Cryptocurrencies */}
      <Card>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Top Cryptocurrencies</h3>
          <p className="text-sm text-text-secondary">Price movements in the last 24h</p>
        </div>
        <div className="space-y-3">
          {topCryptos.map((crypto) => (
            <div key={crypto.symbol} className="flex items-center justify-between py-3 border-b border-gray-800 last:border-b-0">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-text-primary">{crypto.symbol}</span>
                </div>
                <div>
                  <p className="font-medium text-text-primary">{crypto.name}</p>
                  <p className="text-sm text-text-secondary">{crypto.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-text-primary">${crypto.price.toLocaleString()}</p>
                <p className={`text-sm flex items-center justify-end ${crypto.change >= 0 ? 'text-accent' : 'text-red-400'}`}>
                  {crypto.change >= 0 ? (
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 mr-1" />
                  )}
                  {crypto.changePercent >= 0 ? '+' : ''}{crypto.changePercent}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default Dashboard