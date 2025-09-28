import React, { useState, useEffect } from 'react'
import Card from './Card'
import { Plus, Trash2, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts'

const Portfolio = () => {
  const [holdings, setHoldings] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newHolding, setNewHolding] = useState({ symbol: '', amount: '', price: '' })

  useEffect(() => {
    // Mock portfolio data
    setHoldings([
      { id: 1, symbol: 'BTC', name: 'Bitcoin', amount: 0.5, price: 44500, value: 22250, change: 2.34 },
      { id: 2, symbol: 'ETH', name: 'Ethereum', amount: 8.2, price: 2720, value: 22304, change: -1.63 },
      { id: 3, symbol: 'BNB', name: 'BNB', amount: 45, price: 315.4, value: 14193, change: 4.23 },
      { id: 4, symbol: 'ADA', name: 'Cardano', amount: 2500, price: 0.485, value: 1212.5, change: 4.97 }
    ])
  }, [])

  const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0)
  const totalChange = holdings.reduce((sum, holding) => sum + (holding.value * holding.change / 100), 0)
  const totalChangePercent = (totalChange / totalValue) * 100

  const handleAddHolding = (e) => {
    e.preventDefault()
    if (newHolding.symbol && newHolding.amount && newHolding.price) {
      const amount = parseFloat(newHolding.amount)
      const price = parseFloat(newHolding.price)
      const value = amount * price
      
      const holding = {
        id: Date.now(),
        symbol: newHolding.symbol.toUpperCase(),
        name: newHolding.symbol,
        amount,
        price,
        value,
        change: 0
      }
      
      setHoldings([...holdings, holding])
      setNewHolding({ symbol: '', amount: '', price: '' })
      setShowAddForm(false)
    }
  }

  const handleRemoveHolding = (id) => {
    setHoldings(holdings.filter(holding => holding.id !== id))
  }

  const pieData = holdings.map((holding, index) => ({
    name: holding.symbol,
    value: holding.value,
    color: `hsl(${(index * 360 / holdings.length)}, 70%, 50%)`
  }))

  const COLORS = ['hsl(130, 70%, 45%)', 'hsl(210, 100%, 50%)', 'hsl(45, 90%, 55%)', 'hsl(280, 70%, 50%)']

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-text-primary mb-4 sm:mb-0">Portfolio</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Holding</span>
        </button>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center space-x-3">
            <DollarSign className="w-8 h-8 text-accent" />
            <div>
              <p className="text-sm text-text-secondary">Total Value</p>
              <p className="text-2xl font-bold text-text-primary">${totalValue.toLocaleString()}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            {totalChange >= 0 ? (
              <TrendingUp className="w-8 h-8 text-accent" />
            ) : (
              <TrendingDown className="w-8 h-8 text-red-400" />
            )}
            <div>
              <p className="text-sm text-text-secondary">24h Change</p>
              <p className={`text-2xl font-bold ${totalChange >= 0 ? 'text-accent' : 'text-red-400'}`}>
                ${Math.abs(totalChange).toLocaleString()}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            {totalChangePercent >= 0 ? (
              <TrendingUp className="w-8 h-8 text-accent" />
            ) : (
              <TrendingDown className="w-8 h-8 text-red-400" />
            )}
            <div>
              <p className="text-sm text-text-secondary">Percentage</p>
              <p className={`text-2xl font-bold ${totalChangePercent >= 0 ? 'text-accent' : 'text-red-400'}`}>
                {totalChangePercent >= 0 ? '+' : ''}{totalChangePercent.toFixed(2)}%
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Add Holding Form */}
      {showAddForm && (
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Add New Holding</h3>
          <form onSubmit={handleAddHolding} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Symbol (e.g., BTC)"
              value={newHolding.symbol}
              onChange={(e) => setNewHolding({ ...newHolding, symbol: e.target.value })}
              className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              step="any"
              placeholder="Amount"
              value={newHolding.amount}
              onChange={(e) => setNewHolding({ ...newHolding, amount: e.target.value })}
              className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              step="any"
              placeholder="Price ($)"
              value={newHolding.price}
              onChange={(e) => setNewHolding({ ...newHolding, price: e.target.value })}
              className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 bg-accent text-white rounded-md hover:bg-green-600 transition-colors"
            >
              Add
            </button>
          </form>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Allocation */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Portfolio Allocation</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                  className="text-xs text-text-primary"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Holdings Value Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Holdings Value</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={holdings}>
                <XAxis dataKey="symbol" axisLine={false} tickLine={false} className="text-xs text-text-secondary" />
                <YAxis hide />
                <Bar dataKey="value" fill="hsl(130, 70%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Holdings List */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Holdings</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 text-text-secondary">Asset</th>
                <th className="text-right py-3 text-text-secondary">Amount</th>
                <th className="text-right py-3 text-text-secondary">Price</th>
                <th className="text-right py-3 text-text-secondary">Value</th>
                <th className="text-right py-3 text-text-secondary">24h %</th>
                <th className="text-right py-3 text-text-secondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((holding) => (
                <tr key={holding.id} className="border-b border-gray-800 last:border-b-0">
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-text-primary">{holding.symbol}</span>
                      </div>
                      <div>
                        <p className="font-medium text-text-primary">{holding.symbol}</p>
                        <p className="text-sm text-text-secondary">{holding.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-4 text-text-primary">{holding.amount}</td>
                  <td className="text-right py-4 text-text-primary">${holding.price.toLocaleString()}</td>
                  <td className="text-right py-4 text-text-primary">${holding.value.toLocaleString()}</td>
                  <td className={`text-right py-4 ${holding.change >= 0 ? 'text-accent' : 'text-red-400'}`}>
                    {holding.change >= 0 ? '+' : ''}{holding.change}%
                  </td>
                  <td className="text-right py-4">
                    <button
                      onClick={() => handleRemoveHolding(holding.id)}
                      className="p-1 text-text-secondary hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {holdings.length === 0 && (
          <div className="text-center py-8">
            <p className="text-text-secondary">No holdings added yet. Add your first cryptocurrency holding above.</p>
          </div>
        )}
      </Card>
    </div>
  )
}

export default Portfolio