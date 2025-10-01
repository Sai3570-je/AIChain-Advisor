import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(cors());
app.use(express.json());

// Mock data
const mockStrategy = {
  id: 'strategy-' + Date.now(),
  title: 'Balanced Yield Matrix',
  summary: 'Diversified allocations combining stable yields, real-world asset ramp, and curated DeFi opportunities with automated risk controls.',
  riskLevel: 'Medium',
  expectedApy: 8.7,
  allocations: [
    { name: 'Stablecoins', percentage: 40, color: '#00ff88' },
    { name: 'RWAs', percentage: 30, color: '#00b7ff' },
    { name: 'DeFi', percentage: 30, color: '#8d4cff' }
  ],
  steps: [
    'Deploy 40% into BlockDAG-powered stablecoin vault with daily settlement.',
    'Allocate 30% to tokenized green bonds yielding 9.1% APY.',
    'Stream remaining 30% through privacy-preserving perpetual strategy indexed to ETH/BTC momentum.'
  ],
  timestamp: new Date().toISOString()
};

const mockPortfolio = {
  portfolio: {
    totalValue: 5000,
    averageApy: 8.5,
    privacyVerified: true,
    allocations: [
      { name: 'Stablecoins', percentage: 40, color: '#00ff88' },
      { name: 'RWAs', percentage: 30, color: '#00b7ff' },
      { name: 'DeFi', percentage: 30, color: '#8d4cff' }
    ]
  },
  transactions: [
    {
      id: 'txn-1',
      date: new Date().toISOString(),
      action: 'Executed Balanced Yield Matrix',
      amount: '$2,000',
      status: 'Completed',
      hash: '0x21f0d5ae68c9412351fd8a163ca58b2c1927e4cdc3bc3f4925f894381a0fdef1'
    },
    {
      id: 'txn-2',
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
      action: 'Rebalanced RWAs',
      amount: '$1,500',
      status: 'Completed',
      hash: '0x42abc123def456789012345678901234567890123456789012345678901234'
    },
    {
      id: 'txn-3',
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
      action: 'Auto-compound stablecoin vault',
      amount: '$800',
      status: 'Pending',
      hash: '0x789def012345678901234567890123456789012345678901234567890abc'
    }
  ]
};

const mockAuditTrail = [
  {
    strategyHash: '0x6f89a1b2c3d4e5f67890abcdef1234567890abcdef1234567890abcdef12b3c1',
    timestamp: new Date().toISOString(),
    transactionHash: '0x21f0d5ae68c9412351fd8a163ca58b2c1927e4cdc3bc3f4925f894381a0fdef1',
    status: 'Verified'
  },
  {
    strategyHash: '0x123abc456def789012345678901234567890123456789012345678901234',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    transactionHash: '0x987fed654cba321098765432109876543210987654321098765432109876',
    status: 'Verified'
  }
];

// Routes
app.get('/', (req, res) => {
  res.json({
    name: 'AIChain Advisor API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      recommendation: 'POST /recommendation',
      execute: 'POST /execute',
      portfolio: 'GET /portfolio',
      audit: 'GET /audit/:strategyId'
    }
  });
});

app.post('/recommendation', async (req, res) => {
  console.log('Received recommendation request:', req.body);
  
  try {
    const { prompt, address } = req.body;
    const userPrompt = typeof prompt === 'string' ? prompt : JSON.stringify(prompt);
    
    // Call OpenAI API for intelligent recommendations
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a professional DeFi investment advisor. Provide clear, concise, and actionable investment strategies.

CRITICAL RULES:
1. Answer ONLY what the user asks - no extra fluff
2. Be direct and professional
3. Use specific numbers and percentages
4. Recommend real protocols (Aave, Compound, Uniswap, Curve, Lido, etc.)
5. Base APY on realistic current market rates
6. Keep explanations brief but informative

RESPONSE FORMAT (JSON):
{
  "title": "Clear strategy name (e.g., 'Conservative Yield Strategy')",
  "summary": "One sentence overview of the strategy",
  "riskLevel": "Low" | "Medium" | "High",
  "expectedApy": number (realistic: Low=3-7%, Medium=8-15%, High=16-30%),
  "allocations": [
    {"name": "Asset Type", "percentage": number, "color": "#hexcolor"}
  ],
  "steps": [
    "Specific action with protocol name and percentage",
    "Another specific action",
    "3-5 steps total"
  ],
  "reasoning": "2-3 sentences explaining why this fits their risk/capital profile",
  "risks": "2-3 key risks in plain language",
  "tips": [
    "Practical tip 1",
    "Practical tip 2",
    "2-3 tips maximum"
  ]
}

ALLOCATION COLORS:
- Stablecoins: #00ff88
- RWAs (Real World Assets): #00b7ff
- DeFi (Yield Farming/Lending): #8d4cff
- Layer 1 (ETH, SOL, AVAX): #ff6b6b
- Layer 2 (Arbitrum, Optimism): #ffd93d
- NFTs: #a78bfa
- Derivatives/Perps: #f97316

EXAMPLE PROTOCOLS BY CATEGORY:
- Stablecoins: Aave USDC, Compound DAI, Curve 3pool
- DeFi: Uniswap V3, Curve, Convex, Yearn
- Layer 1: Lido ETH staking, Rocket Pool
- Layer 2: GMX, Gains Network

Be professional, precise, and helpful. No marketing speak.`
        },
        {
          role: "user",
          content: userPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1200,
      response_format: { type: "json_object" }
    });

    const aiResponse = completion.choices[0].message.content;
    const strategy = JSON.parse(aiResponse);
    
    // Add metadata
    const plan = {
      id: 'strategy-' + Date.now(),
      timestamp: new Date().toISOString(),
      ...strategy
    };
    
    console.log('AI-generated strategy:', plan.title);
    res.json({ plan });
    
  } catch (error) {
    console.error('OpenAI API error:', error.message);
    
    // Fallback to mock strategy if API fails
    console.log('Falling back to mock strategy');
    res.json({ plan: mockStrategy });
  }
});

// New endpoint for general chat (tips, advice, questions)
app.post('/chat', async (req, res) => {
  console.log('Received chat request');
  
  try {
    const { message, conversationHistory } = req.body;
    
    const messages = [
      {
        role: "system",
        content: `You are a professional DeFi and blockchain advisor. Provide clear, accurate, and concise answers.

CRITICAL RULES:
1. Answer ONLY what is asked - no unnecessary information
2. Be direct and professional - no fluff or marketing speak
3. Use simple language - explain complex concepts clearly
4. Provide specific examples when relevant
5. Keep responses under 150 words unless detailed explanation is requested
6. Use bullet points for lists
7. Cite real protocols and projects when applicable

TOPICS YOU COVER:
- DeFi protocols (Aave, Compound, Uniswap, Curve, etc.)
- Blockchain technology and concepts
- Investment strategies and risk management
- Smart contracts and Web3
- Gas optimization
- Portfolio diversification
- Market analysis

RESPONSE STYLE:
- Professional but approachable
- Clear and concise
- Factual and accurate
- No emojis unless user uses them first
- No hype or speculation
- Admit when you don't know something

EXAMPLE GOOD RESPONSE:
User: "What is yield farming?"
You: "Yield farming is providing liquidity to DeFi protocols in exchange for rewards. You deposit tokens into liquidity pools (like Uniswap or Curve), and earn fees plus protocol tokens. Returns vary from 5-30% APY depending on risk. Main risks: impermanent loss, smart contract vulnerabilities, and token price volatility."

EXAMPLE BAD RESPONSE:
"Wow! 🚀 Yield farming is an AMAZING opportunity to earn passive income! It's super exciting and everyone is doing it! You can make tons of money..."

Be professional, precise, and helpful.`
      }
    ];
    
    // Add conversation history if provided
    if (conversationHistory && Array.isArray(conversationHistory)) {
      messages.push(...conversationHistory.slice(-8)); // Last 8 messages for context
    }
    
    // Add current message
    messages.push({
      role: "user",
      content: message
    });
    
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: messages,
      temperature: 0.6,
      max_tokens: 400
    });
    
    const reply = completion.choices[0].message.content;
    
    res.json({ 
      reply,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Chat API error:', error.message);
    res.status(500).json({ 
      error: 'Unable to process chat request',
      reply: "I'm experiencing connection issues. Please try again in a moment."
    });
  }
});

app.post('/execute', (req, res) => {
  console.log('Executing strategy:', req.body);
  
  const txHash = '0x' + Math.random().toString(16).substring(2, 66);
  
  setTimeout(() => {
    res.json({ txHash });
  }, 800);
});

app.get('/portfolio', (req, res) => {
  console.log('Fetching portfolio data');
  res.json(mockPortfolio);
});

app.get('/audit/:strategyId', (req, res) => {
  console.log('Fetching audit trail for:', req.params.strategyId);
  res.json({ audit: mockAuditTrail });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 AIChain Advisor Backend running on http://localhost:${PORT}`);
  console.log(`📊 API Documentation: http://localhost:${PORT}`);
});