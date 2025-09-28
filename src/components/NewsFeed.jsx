import React, { useState, useEffect } from 'react'
import Card from './Card'
import { ExternalLink, TrendingUp, TrendingDown, Minus, Sparkles } from 'lucide-react'
import { generateAIInsights } from '../services/aiService'

const NewsFeed = () => {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All News' },
    { id: 'bitcoin', label: 'Bitcoin' },
    { id: 'ethereum', label: 'Ethereum' },
    { id: 'defi', label: 'DeFi' },
    { id: 'nft', label: 'NFT' }
  ]

  useEffect(() => {
    // Mock news data with AI sentiment analysis
    setTimeout(async () => {
      const mockArticles = [
        {
          id: 1,
          title: "Bitcoin Reaches New All-Time High as Institutional Adoption Grows",
          source: "CryptoNews",
          publishedAt: "2024-01-15T10:30:00Z",
          url: "https://example.com/article1",
          category: "bitcoin",
          tokensMentioned: ["BTC"],
          content: "Bitcoin has reached a new all-time high following increased institutional adoption and positive regulatory developments.",
          sentimentScore: 0.8
        },
        {
          id: 2,
          title: "Ethereum 2.0 Staking Rewards Decline as Network Matures",
          source: "BlockchainDaily",
          publishedAt: "2024-01-15T08:15:00Z",
          url: "https://example.com/article2",
          category: "ethereum",
          tokensMentioned: ["ETH"],
          content: "Ethereum staking rewards have decreased as the network stabilizes and more validators join the consensus mechanism.",
          sentimentScore: -0.2
        },
        {
          id: 3,
          title: "DeFi TVL Surpasses $100B Mark Amid Growing User Adoption",
          source: "DeFiPulse",
          publishedAt: "2024-01-15T06:45:00Z",
          url: "https://example.com/article3",
          category: "defi",
          tokensMentioned: ["UNI", "AAVE"],
          content: "Total Value Locked in DeFi protocols has exceeded $100 billion, marking a significant milestone for decentralized finance.",
          sentimentScore: 0.6
        },
        {
          id: 4,
          title: "NFT Market Shows Signs of Recovery with New Use Cases",
          source: "NFTToday",
          publishedAt: "2024-01-14T16:20:00Z",
          url: "https://example.com/article4",
          category: "nft",
          tokensMentioned: ["ETH"],
          content: "The NFT market is showing signs of recovery as new utility-focused use cases emerge beyond traditional collectibles.",
          sentimentScore: 0.3
        },
        {
          id: 5,
          title: "Regulatory Clarity Boosts Crypto Market Confidence",
          source: "CryptoRegulatory",
          publishedAt: "2024-01-14T14:10:00Z",
          url: "https://example.com/article5",
          category: "all",
          tokensMentioned: ["BTC", "ETH"],
          content: "New regulatory frameworks provide clearer guidelines for cryptocurrency operations, boosting market confidence.",
          sentimentScore: 0.7
        }
      ]

      // Generate AI insights for each article
      const articlesWithInsights = await Promise.all(
        mockArticles.map(async (article) => {
          const aiInsight = await generateAIInsights(article.content, article.tokensMentioned)
          return { ...article, aiInsight }
        })
      )

      setArticles(articlesWithInsights)
      setLoading(false)
    }, 1500)
  }, [])

  const getSentimentIcon = (score) => {
    if (score > 0.3) return <TrendingUp className="w-4 h-4 text-accent" />
    if (score < -0.3) return <TrendingDown className="w-4 h-4 text-red-400" />
    return <Minus className="w-4 h-4 text-text-secondary" />
  }

  const getSentimentLabel = (score) => {
    if (score > 0.3) return { label: 'Bullish', color: 'text-accent' }
    if (score < -0.3) return { label: 'Bearish', color: 'text-red-400' }
    return { label: 'Neutral', color: 'text-text-secondary' }
  }

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory)

  const formatTimeAgo = (dateString) => {
    const now = new Date()
    const publishedDate = new Date(dateString)
    const diffInHours = Math.floor((now - publishedDate) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex space-x-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-surface h-10 w-20 rounded-md animate-pulse"></div>
          ))}
        </div>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-surface h-32 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold text-text-primary mb-4 sm:mb-0">Crypto News Feed</h2>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Sparkles className="w-4 h-4 text-accent" />
          <span>AI-powered sentiment analysis</span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
              selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-gray-800'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* News Articles */}
      <div className="space-y-4">
        {filteredArticles.map((article) => {
          const sentiment = getSentimentLabel(article.sentimentScore)
          return (
            <Card key={article.id} hoverable>
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
                      <span>{article.source}</span>
                      <span>•</span>
                      <span>{formatTimeAgo(article.publishedAt)}</span>
                      <span>•</span>
                      <div className="flex items-center space-x-1">
                        {getSentimentIcon(article.sentimentScore)}
                        <span className={sentiment.color}>{sentiment.label}</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-4 p-2 text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                {/* Tokens Mentioned */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text-secondary">Tokens:</span>
                  <div className="flex space-x-1">
                    {article.tokensMentioned.map((token) => (
                      <span
                        key={token}
                        className="px-2 py-1 bg-gray-800 text-xs font-medium text-text-primary rounded"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI Insight */}
                {article.aiInsight && (
                  <div className="bg-gray-800 rounded-md p-3 border-l-4 border-accent">
                    <div className="flex items-center space-x-2 mb-2">
                      <Sparkles className="w-4 h-4 text-accent" />
                      <span className="text-sm font-medium text-accent">AI Insight</span>
                    </div>
                    <p className="text-sm text-text-secondary">{article.aiInsight}</p>
                  </div>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      {filteredArticles.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <p className="text-text-secondary">No articles found for this category.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default NewsFeed