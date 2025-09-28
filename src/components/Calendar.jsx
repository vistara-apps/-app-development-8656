import React, { useState, useEffect } from 'react'
import Card from './Card'
import { Calendar as CalendarIcon, Clock, ExternalLink, Filter } from 'lucide-react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from 'date-fns'

const Calendar = () => {
  const [events, setEvents] = useState([])
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  const eventTypes = [
    { id: 'all', label: 'All Events' },
    { id: 'ido', label: 'IDO/ICO' },
    { id: 'fork', label: 'Hard Fork' },
    { id: 'listing', label: 'Exchange Listing' },
    { id: 'announcement', label: 'Announcement' },
    { id: 'update', label: 'Protocol Update' }
  ]

  useEffect(() => {
    // Mock events data
    setTimeout(() => {
      setEvents([
        {
          id: 1,
          title: 'Bitcoin Taproot Anniversary',
          date: new Date(2024, 0, 16),
          type: 'announcement',
          description: 'Celebrating one year since the Taproot upgrade activation',
          relatedTokens: ['BTC'],
          importance: 'medium',
          url: 'https://example.com/taproot-anniversary'
        },
        {
          id: 2,
          title: 'Ethereum Dencun Upgrade',
          date: new Date(2024, 0, 18),
          type: 'update',
          description: 'Major protocol upgrade bringing improved scalability',
          relatedTokens: ['ETH'],
          importance: 'high',
          url: 'https://example.com/dencun-upgrade'
        },
        {
          id: 3,
          title: 'New DeFi Project IDO',
          date: new Date(2024, 0, 20),
          type: 'ido',
          description: 'Initial DEX Offering for innovative DeFi protocol',
          relatedTokens: ['ETH', 'UNI'],
          importance: 'medium',
          url: 'https://example.com/defi-ido'
        },
        {
          id: 4,
          title: 'Binance Listing Announcement',
          date: new Date(2024, 0, 22),
          type: 'listing',
          description: 'Major altcoin to be listed on Binance exchange',
          relatedTokens: ['BNB'],
          importance: 'high',
          url: 'https://example.com/binance-listing'
        },
        {
          id: 5,
          title: 'Cardano Governance Vote',
          date: new Date(2024, 0, 25),
          type: 'announcement',
          description: 'Community vote on protocol governance proposal',
          relatedTokens: ['ADA'],
          importance: 'medium',
          url: 'https://example.com/ada-vote'
        }
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'ido': return 'bg-accent'
      case 'fork': return 'bg-orange-500'
      case 'listing': return 'bg-primary'
      case 'announcement': return 'bg-purple-500'
      case 'update': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  const getImportanceColor = (importance) => {
    switch (importance) {
      case 'high': return 'border-red-400'
      case 'medium': return 'border-yellow-400'
      case 'low': return 'border-green-400'
      default: return 'border-gray-400'
    }
  }

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(event => event.type === filter)

  const selectedDateEvents = filteredEvents.filter(event => 
    isSameDay(event.date, selectedDate)
  )

  const upcomingEvents = filteredEvents
    .filter(event => event.date >= new Date())
    .sort((a, b) => a.date - b.date)
    .slice(0, 5)

  // Calendar grid
  const monthStart = startOfMonth(selectedDate)
  const monthEnd = endOfMonth(selectedDate)
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const hasEvents = (date) => {
    return filteredEvents.some(event => isSameDay(event.date, date))
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex justify-between items-center">
          <div className="bg-surface h-8 w-48 rounded"></div>
          <div className="bg-surface h-10 w-32 rounded"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-surface h-96 rounded-lg"></div>
          <div className="bg-surface h-96 rounded-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-text-primary mb-4 sm:mb-0">Crypto Event Calendar</h2>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-text-secondary" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 bg-surface border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {eventTypes.map((type) => (
              <option key={type.id} value={type.id}>{type.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-2">
          <Card>
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-text-primary">
                {format(selectedDate, 'MMMM yyyy')}
              </h3>
            </div>
            
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="p-2 text-center text-sm text-text-secondary font-medium">
                  {day}
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day) => (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDate(day)}
                  className={`
                    p-2 text-sm rounded-md transition-colors relative
                    ${isSameDay(day, selectedDate) ? 'bg-primary text-white' : 'hover:bg-gray-800'}
                    ${isToday(day) ? 'ring-2 ring-accent' : ''}
                    ${hasEvents(day) ? 'font-bold' : ''}
                  `}
                >
                  {format(day, 'd')}
                  {hasEvents(day) && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Upcoming Events */}
        <div className="space-y-4">
          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">Upcoming Events</h3>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className={`p-3 rounded-md border-l-4 bg-gray-800 ${getImportanceColor(event.importance)}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-text-primary text-sm">{event.title}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full text-white ${getEventTypeColor(event.type)}`}>
                      {event.type.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-xs text-text-secondary mb-2">
                    <Clock className="w-3 h-3" />
                    <span>{format(event.date, 'MMM d, yyyy')}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1 mb-2">
                    {event.relatedTokens.map((token) => (
                      <span
                        key={token}
                        className="px-2 py-1 bg-gray-700 text-xs font-medium text-text-primary rounded"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                  
                  {event.url && (
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-xs text-primary hover:text-blue-400"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Learn more</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Selected Date Events */}
      {selectedDateEvents.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Events on {format(selectedDate, 'MMMM d, yyyy')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedDateEvents.map((event) => (
              <div
                key={event.id}
                className={`p-4 rounded-md border-l-4 bg-gray-800 ${getImportanceColor(event.importance)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-text-primary">{event.title}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full text-white ${getEventTypeColor(event.type)}`}>
                    {event.type.toUpperCase()}
                  </span>
                </div>
                
                <p className="text-sm text-text-secondary mb-3">{event.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    {event.relatedTokens.map((token) => (
                      <span
                        key={token}
                        className="px-2 py-1 bg-gray-700 text-xs font-medium text-text-primary rounded"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                  
                  {event.url && (
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 text-sm text-primary hover:text-blue-400"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Details</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {filteredEvents.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <CalendarIcon className="w-12 h-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">No events found for the selected filter.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Calendar