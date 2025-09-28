import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_API_KEY || 'demo-key', 
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateAIInsights = async (content, tokensMentioned) => {
  try {
    // For demo purposes, return mock insights if no API key
    if (!process.env.VITE_OPENAI_API_KEY || process.env.VITE_OPENAI_API_KEY === 'demo-key') {
      return generateMockInsight(content, tokensMentioned);
    }

    const prompt = `
      Analyze this crypto news article and provide a brief insight (max 100 words) focusing on:
      1. Market impact for mentioned tokens: ${tokensMentioned.join(', ')}
      2. Key takeaways for investors
      3. Potential trading opportunities or risks
      
      Article: ${content}
      
      Provide a concise, actionable insight:
    `;

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a crypto market analyst providing concise, actionable insights for investors."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 150,
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || generateMockInsight(content, tokensMentioned);
  } catch (error) {
    console.warn('AI service error, using mock insight:', error);
    return generateMockInsight(content, tokensMentioned);
  }
};

const generateMockInsight = (content, tokensMentioned) => {
  const insights = [
    `Positive momentum for ${tokensMentioned[0]} could drive short-term price appreciation. Consider monitoring volume for confirmation signals.`,
    `This development may create volatility for ${tokensMentioned.join(' and ')}. Risk management strategies recommended for active positions.`,
    `Market sentiment appears bullish for ${tokensMentioned[0]}. Look for breakout patterns above key resistance levels.`,
    `Regulatory clarity could benefit ${tokensMentioned.join(', ')} long-term. Consider DCA strategies for gradual accumulation.`,
    `Technical indicators suggest ${tokensMentioned[0]} may see increased trading activity. Monitor support/resistance levels closely.`
  ];
  
  return insights[Math.floor(Math.random() * insights.length)];
};

export const analyzeSentiment = async (text) => {
  try {
    if (!process.env.VITE_OPENAI_API_KEY || process.env.VITE_OPENAI_API_KEY === 'demo-key') {
      // Return mock sentiment score between -1 and 1
      return (Math.random() * 2 - 1);
    }

    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "Analyze the sentiment of crypto news. Return only a number between -1 (very negative) and 1 (very positive)."
        },
        {
          role: "user",
          content: text
        }
      ],
      max_tokens: 10,
      temperature: 0.3,
    });

    const sentiment = parseFloat(response.choices[0]?.message?.content) || 0;
    return Math.max(-1, Math.min(1, sentiment));
  } catch (error) {
    console.warn('Sentiment analysis error:', error);
    return Math.random() * 2 - 1; // Random sentiment as fallback
  }
};