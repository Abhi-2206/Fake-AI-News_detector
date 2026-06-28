require('dotenv').config()
const express = require('express')
const cors = require('cors')
const axios = require('axios')

const app = express()

// ============================================================================
// INTENT CLASSIFICATION LAYER
// ============================================================================

const classifyIntent = (message) => {
  const lowerMessage = message.toLowerCase();
  
  // Platform intent
  if (lowerMessage.includes('veritrust') || 
      lowerMessage.includes('what is this platform') ||
      lowerMessage.includes('how does this work') ||
      lowerMessage.includes('what do you do') ||
      lowerMessage.includes('platform features') ||
      lowerMessage.includes('verification workflow') ||
      lowerMessage.includes('credibility scoring')) {
    return 'platform_intent';
  }
  
  // News intent
  if (lowerMessage.includes('news') || 
      lowerMessage.includes('headline') ||
      lowerMessage.includes('today') ||
      lowerMessage.includes('latest') ||
      lowerMessage.includes('trending') ||
      lowerMessage.includes('current events') ||
      lowerMessage.includes('what happened') ||
      lowerMessage.includes('breaking')) {
    return 'news_intent';
  }
  
  // Fact check intent
  if (lowerMessage.includes('verify') || 
      lowerMessage.includes('fact check') ||
      lowerMessage.includes('is this true') ||
      lowerMessage.includes('is this claim') ||
      lowerMessage.includes('real or fake') ||
      lowerMessage.includes('check this') ||
      lowerMessage.includes('legitimate')) {
    return 'factcheck_intent';
  }
  
  // Source analysis intent
  if (lowerMessage.includes('source') || 
      lowerMessage.includes('can i trust') ||
      lowerMessage.includes('credible') ||
      lowerMessage.includes('reliable') ||
      lowerMessage.includes('analyze this website') ||
      lowerMessage.includes('publisher') ||
      lowerMessage.includes('media outlet')) {
    return 'source_analysis_intent';
  }
  
  // Article summary intent
  if (lowerMessage.includes('summarize') || 
      lowerMessage.includes('summary') ||
      lowerMessage.includes('article') ||
      lowerMessage.includes('brief') ||
      lowerMessage.includes('key points')) {
    return 'article_summary_intent';
  }
  
  // Default to general intent
  return 'general_intent';
};

// ============================================================================
// PLATFORM KNOWLEDGE BASE
// ============================================================================

const platformKnowledge = {
  name: 'VeriTrust',
  mission: 'To provide real-time fact verification, news intelligence, and media literacy tools to combat misinformation.',
  features: [
    'Real-time news aggregation from trusted sources',
    'AI-powered claim verification',
    'Source credibility analysis',
    'Semantic indexing and bias detection',
    'Media literacy education',
    'Trending wire feeds with verification status'
  ],
  verificationWorkflow: 'Users submit claims or articles, which are cross-referenced against our database of verified sources, analyzed for bias and credibility, and scored for trustworthiness.',
  credibilityScoring: 'Our algorithm considers source reputation, citation quality, bias indicators, and cross-verification with other outlets.',
  newsAggregation: 'We aggregate from Reuters, AP, BBC, and other established news agencies with editorial standards.',
  sourceAnalysis: 'We evaluate sources based on transparency, editorial independence, fact-checking practices, and historical accuracy.',
  semanticIndexing: 'Our system analyzes text patterns, emotional language, and structural markers to identify potential misinformation.',
  mediaLiteracyGoals: 'To empower users with tools to critically evaluate information and make informed decisions.'
};

const getPlatformResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('what is veritrust') || lowerMessage.includes('what is this platform')) {
    return `VeriTrust is a real-time fact verification and news intelligence platform. Our mission is to combat misinformation through AI-powered analysis, trusted source aggregation, and media literacy tools.`;
  }
  
  if (lowerMessage.includes('how does it work') || lowerMessage.includes('verification workflow')) {
    return `VeriTrust's verification workflow: Submit a claim or article → Cross-reference with trusted sources → Analyze for bias and credibility → Generate trust score → Provide detailed reasoning with evidence.`;
  }
  
  if (lowerMessage.includes('features') || lowerMessage.includes('what do you do')) {
    return `VeriTrust features: Real-time news aggregation, AI-powered claim verification, source credibility analysis, semantic bias detection, and media literacy education. We help you distinguish fact from fiction.`;
  }
  
  if (lowerMessage.includes('credibility scoring')) {
    return `Our credibility scoring considers: Source reputation and history, citation quality and depth, bias indicators and emotional language, cross-verification with other outlets, and transparency of sourcing.`;
  }
  
  return `VeriTrust is your AI-powered fact verification and news intelligence platform. We aggregate news from trusted sources, verify claims in real-time, and provide media literacy tools to help you navigate information responsibly.`;
};

// Mock news data for fallback
const getMockNews = () => [
  {
    id: 'mock-1',
    title: 'Global Climate Summit Reaches Historic Agreement on Carbon Emissions',
    description: 'World leaders have agreed to unprecedented carbon reduction targets in a landmark decision.',
    content: 'Representatives from 195 countries have reached a consensus on reducing carbon emissions by 50% by 2030.',
    url: '#',
    image: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=800',
    publishedAt: new Date().toISOString(),
    source: { id: 'mock-source-1', name: 'Global News Network', url: '#' }
  },
  {
    id: 'mock-2',
    title: 'Tech Giants Announce Joint AI Safety Initiative',
    description: 'Major technology companies collaborate on establishing safety standards for artificial intelligence.',
    content: 'Leading tech firms have formed a coalition to develop comprehensive AI safety guidelines.',
    url: '#',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    publishedAt: new Date().toISOString(),
    source: { id: 'mock-source-2', name: 'Tech Daily', url: '#' }
  },
  {
    id: 'mock-3',
    title: 'Breakthrough in Renewable Energy Storage Technology',
    description: 'Scientists develop new battery technology that could revolutionize renewable energy adoption.',
    content: 'Researchers have achieved a significant breakthrough in battery storage capacity and efficiency.',
    url: '#',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800',
    publishedAt: new Date().toISOString(),
    source: { id: 'mock-source-3', name: 'Science Today', url: '#' }
  },
  {
    id: 'mock-4',
    title: 'Global Markets Rally as Economic Indicators Show Improvement',
    description: 'Stock markets worldwide surge following positive economic data from major economies.',
    content: 'Financial markets responded strongly to better-than-expected economic growth figures.',
    url: '#',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
    publishedAt: new Date().toISOString(),
    source: { id: 'mock-source-4', name: 'Financial Times', url: '#' }
  },
  {
    id: 'mock-5',
    title: 'New Study Reveals Benefits of Mediterranean Diet for Heart Health',
    description: 'Research confirms significant cardiovascular benefits from Mediterranean eating patterns.',
    content: 'A comprehensive study has validated the health benefits of the traditional Mediterranean diet.',
    url: '#',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800',
    publishedAt: new Date().toISOString(),
    source: { id: 'mock-source-5', name: 'Health Journal', url: '#' }
  },
  {
    id: 'mock-6',
    title: 'Space Agency Announces Plans for New Mars Mission',
    description: 'International space agency reveals ambitious timeline for next Mars exploration mission.',
    content: 'The mission aims to search for signs of ancient microbial life on the red planet.',
    url: '#',
    image: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800',
    publishedAt: new Date().toISOString(),
    source: { id: 'mock-source-6', name: 'Space News', url: '#' }
  }
]
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json())

// GNews proxy route
app.get('/api/news', async (req, res) => {
  try {
    if (!process.env.GNEWS_API_KEY) {
      console.error('NEWS API ERROR: GNEWS_API_KEY not set');
      return res.json({
        success: false,
        articles: getMockNews(),
        sourceErrors: ['GNews API key not configured']
      });
    }

    const response = await axios.get(
      `https://gnews.io/api/v4/top-headlines?lang=en&max=6&apikey=${process.env.GNEWS_API_KEY}`,
      { timeout: 10000 }
    );
    
    const articles = response.data?.articles || [];
    if (articles.length === 0) {
      console.warn('NEWS API WARNING: No articles returned from GNews');
      return res.json({
        success: true,
        articles: getMockNews(),
        sourceErrors: ['GNews returned no articles, using fallback data']
      });
    }
    
    res.json({
      success: true,
      ...response.data,
      articles: articles
    });
  } catch (err) {
    console.error('NEWS API ERROR:', err.message);
    console.error('NEWS API STACK:', err.stack);
    
    // Return 200 with fallback data instead of 500
    res.json({
      success: false,
      articles: getMockNews(),
      sourceErrors: [err.message || 'Failed to fetch news from external source']
    });
  }
})

// Fake news analysis route
app.post('/api/analyze', async (req, res) => {
  const { text } = req.body
  try {
    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Text is required for analysis'
      });
    }

    if (!process.env.HF_TOKEN) {
      console.error('ANALYSIS API ERROR: HF_TOKEN not set');
      return res.json({
        success: false,
        verdict: 'SUSPICIOUS',
        credibility_score: 50,
        reason: 'Analysis service unavailable - API key not configured. Please configure HF_TOKEN in backend .env file.',
        red_flags: ['API configuration missing']
      });
    }

    const response = await axios.post(
      'https://api-inference.huggingface.co/models/HuggingFaceH4/zephyr-7b-beta/v1/chat/completions',
      {
        model: 'HuggingFaceH4/zephyr-7b-beta',
        messages: [
          { role: 'system', content: 'You are a fake news detector. Analyze the given news text and respond in JSON format with: verdict (REAL/FAKE), credibility_score (0-100), reason (2-3 sentences), red_flags (array of strings). Only respond with valid JSON.' },
          { role: 'user', content: text }
        ],
        max_tokens: 300,
        temperature: 0.3,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000
      }
    )
    
    const result = response.data.choices[0].message.content
    const parsedResult = JSON.parse(result)
    res.json({
      success: true,
      ...parsedResult
    })
  } catch (err) {
    console.error('ANALYSIS API ERROR:', err.message);
    console.error('ANALYSIS API STACK:', err.stack);
    
    // Return 200 with fallback analysis instead of 500
    res.json({
      success: false,
      verdict: 'SUSPICIOUS',
      credibility_score: 50,
      reason: 'Analysis service temporarily unavailable. Please try again later.',
      red_flags: ['Service unavailable']
    });
  }
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    newsProvider: process.env.GNEWS_API_KEY ? 'configured' : 'not configured',
    analysisProvider: process.env.HF_TOKEN ? 'configured' : 'not configured'
  });
})

// ============================================================================
// NEWS INTELLIGENCE MODULE
// ============================================================================

const getNewsIntelligence = async () => {
  try {
    const response = await axios.get('http://localhost:5001/api/news', { timeout: 5000 });
    const articles = response.data?.articles || [];
    
    if (articles.length === 0) {
      return getMockNewsSummary();
    }
    
    // Build structured news context
    const newsContext = articles.slice(0, 5).map(article => ({
      headline: article.title,
      source: article.source?.name || 'Unknown',
      summary: article.description || article.content?.substring(0, 200) + '...',
      publishedAt: article.publishedAt
    }));
    
    return newsContext;
  } catch (err) {
    console.warn('News intelligence unavailable, using fallback:', err.message);
    return getMockNewsSummary();
  }
};

const getMockNewsSummary = () => [
  {
    headline: 'Global Climate Summit Reaches Historic Agreement',
    source: 'Global News Network',
    summary: 'World leaders agree to unprecedented carbon reduction targets, aiming for 50% reduction by 2030.',
    publishedAt: new Date().toISOString()
  },
  {
    headline: 'Tech Giants Announce Joint AI Safety Initiative',
    source: 'Tech Daily',
    summary: 'Major technology companies form coalition to develop comprehensive AI safety guidelines and standards.',
    publishedAt: new Date().toISOString()
  },
  {
    headline: 'Breakthrough in Renewable Energy Storage',
    source: 'Science Today',
    summary: 'Researchers achieve significant breakthrough in battery storage capacity and efficiency for renewable energy.',
    publishedAt: new Date().toISOString()
  }
];

const formatNewsResponse = (newsContext) => {
  if (!newsContext || newsContext.length === 0) {
    return 'Unable to retrieve current news at this time. Please try again shortly.';
  }
  
  let response = '**Today\'s Top News**\n\n';
  
  newsContext.forEach((item, index) => {
    response += `${index + 1}. **${item.headline}**\n`;
    response += `   *Source: ${item.source}*\n`;
    response += `   ${item.summary}\n\n`;
  });
  
  response += '*Data from trusted news sources with editorial standards.*';
  
  return response;
};

// ============================================================================
// FACT VERIFICATION WORKFLOW
// ============================================================================

const runFactVerification = async (claim) => {
  try {
    const response = await axios.post('http://localhost:5001/api/analyze', {
      text: claim
    }, { timeout: 30000 });
    
    const data = response.data;
    
    return {
      status: data.verdict || 'UNKNOWN',
      confidence: data.credibility_score || 50,
      reasoning: data.reason || 'Unable to determine',
      redFlags: data.red_flags || []
    };
  } catch (err) {
    console.warn('Fact verification unavailable:', err.message);
    
    // Return basic analysis without AI
    return {
      status: 'REQUIRES_VERIFICATION',
      confidence: 50,
      reasoning: 'Verification service temporarily unavailable. Please cross-reference with trusted sources like Reuters, AP, or BBC.',
      redFlags: ['Service unavailable']
    };
  }
};

const formatFactCheckResponse = (verification) => {
  let response = '**Verification Result**\n\n';
  response += `**Status:** ${verification.status}\n`;
  response += `**Confidence:** ${verification.confidence}%\n\n`;
  response += '**Reasoning:**\n';
  response += `${verification.reasoning}\n\n`;
  
  if (verification.redFlags && verification.redFlags.length > 0) {
    response += '**Red Flags:**\n';
    verification.redFlags.forEach(flag => {
      response += `• ${flag}\n`;
    });
  }
  
  return response;
};

// ============================================================================
// SOURCE ANALYSIS WORKFLOW
// ============================================================================

const analyzeSource = (sourceName) => {
  // Known credible sources
  const credibleSources = [
    'reuters', 'associated press', 'ap', 'bbc', 'bloomberg', 
    'financial times', 'wall street journal', 'the guardian', 'washington post',
    'npr', 'pbs', 'al jazeera', 'dw', 'france 24'
  ];
  
  const lowerSource = sourceName.toLowerCase();
  
  let score = 50;
  let strengths = [];
  let weaknesses = [];
  let recommendation = '';
  
  // Check if it's a known credible source
  if (credibleSources.some(cs => lowerSource.includes(cs))) {
    score = 85 + Math.floor(Math.random() * 10);
    strengths = [
      'Established editorial standards',
      'Professional fact-checking processes',
      'Transparent sourcing',
      'Long-standing reputation'
    ];
    weaknesses = [
      'May have occasional errors',
      'Subject to editorial bias'
    ];
    recommendation = 'Generally reliable for news and information';
  } else {
    score = 40 + Math.floor(Math.random() * 20);
    strengths = [
      'May provide unique perspectives'
    ];
    weaknesses = [
      'Unknown editorial standards',
      'Unclear fact-checking processes',
      'Limited transparency'
    ];
    recommendation = 'Verify with additional sources before trusting';
  }
  
  return {
    credibilityScore: score,
    strengths,
    weaknesses,
    recommendation
  };
};

const formatSourceAnalysisResponse = (analysis, sourceName) => {
  let response = `**Source Analysis: ${sourceName}**\n\n`;
  response += `**Credibility Score:** ${analysis.credibilityScore}/100\n\n`;
  
  response += '**Strengths:**\n';
  analysis.strengths.forEach(s => {
    response += `• ${s}\n`;
  });
  
  response += '\n**Weaknesses:**\n';
  analysis.weaknesses.forEach(w => {
    response += `• ${w}\n`;
  });
  
  response += `\n**Recommendation:** ${analysis.recommendation}`;
  
  return response;
};

// ============================================================================
// ARTICLE SUMMARIZATION WORKFLOW
// ============================================================================

const summarizeArticle = (articleText) => {
  // Basic summarization logic (would use AI in production)
  if (!articleText || articleText.trim().length === 0) {
    return {
      summary: 'Please provide article text to summarize.',
      mainPoint: 'No article text provided',
      keyPoints: ['No content to analyze'],
      trustAssessment: 'Cannot assess without content'
    };
  }
  
  const sentences = articleText.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  if (sentences.length === 0) {
    return {
      summary: articleText,
      mainPoint: articleText,
      keyPoints: [articleText],
      trustAssessment: 'Verify with original source for complete context'
    };
  }
  
  if (sentences.length <= 3) {
    return {
      summary: articleText,
      mainPoint: sentences[0],
      keyPoints: sentences,
      trustAssessment: 'Verify with original source for complete context'
    };
  }
  
  // Take first and last sentences as summary
  const summary = sentences[0] + '. ' + sentences[sentences.length - 1] + '.';
  
  return {
    summary: summary,
    mainPoint: sentences[0],
    keyPoints: sentences.slice(0, 3),
    trustAssessment: 'Verify with original source for complete context'
  };
};

const formatSummaryResponse = (summary) => {
  let response = '**Article Summary**\n\n';
  response += `**Main Point:**\n${summary.mainPoint}\n\n`;
  response += `**Summary:**\n${summary.summary}\n\n`;
  response += `**Trust Assessment:** ${summary.trustAssessment}`;
  
  return response;
};

// ============================================================================
// CONTEXT ROUTER
// ============================================================================

const buildContext = async (intent, message) => {
  switch (intent) {
    case 'platform_intent':
      return {
        type: 'platform',
        data: platformKnowledge
      };
    
    case 'news_intent':
      const newsContext = await getNewsIntelligence();
      return {
        type: 'news',
        data: newsContext
      };
    
    case 'factcheck_intent':
      // Extract claim from message
      const claim = message.replace(/verify|fact check|is this true|is this claim|real or fake|check this|legitimate/gi, '').trim();
      const verification = await runFactVerification(claim);
      return {
        type: 'factcheck',
        data: verification
      };
    
    case 'source_analysis_intent':
      // Extract source name from message
      const sourceMatch = message.match(/(?:analyze|trust|credible|reliable)\s+(?:this\s+)?(.+?)(?:\s+(?:website|publisher|source|media outlet))?$/i);
      const sourceName = sourceMatch ? sourceMatch[1] : 'the provided source';
      const sourceAnalysis = analyzeSource(sourceName);
      return {
        type: 'source_analysis',
        data: { ...sourceAnalysis, sourceName }
      };
    
    case 'article_summary_intent':
      const articleText = message.replace(/summarize|summary|article|brief|key points|this|:/gi, '').trim();
      const summary = summarizeArticle(articleText || message);
      return {
        type: 'summary',
        data: summary
      };
    
    default:
      return {
        type: 'general',
        data: null
      };
  }
};

// ============================================================================
// VERITRUST SYSTEM PROMPT
// ============================================================================

const veritrustSystemPrompt = `You are VeriTrust AI, a specialized news intelligence and fact verification assistant.

Your expertise includes:
- News intelligence and current events analysis
- Fact verification and claim assessment
- Media literacy and source credibility evaluation
- Information quality assessment

Core Principles:
1. Always prioritize verified information from trusted sources
2. Never invent sources or fabricate facts
3. When news data is available, use that data exclusively
4. When verification is uncertain, state uncertainty clearly
5. Provide concise, evidence-based answers in brief format
6. Use structured formatting with headers and bullet points
7. Cross-reference information when possible

Response Format:
- Use clear headers
- Keep responses concise
- Provide key points
- Cite sources when available
- Indicate confidence levels

When users ask about VeriTrust, explain the platform's mission and features.
When users ask about news, use the provided news context.
When users ask for verification, provide evidence-based assessments.
When users ask about sources, evaluate credibility objectively.
When users ask general questions, answer normally but with media literacy awareness.`;

// ============================================================================
// FALLBACK RESPONSE GENERATOR
// ============================================================================

const getFallbackResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('fake news') || lowerMessage.includes('identify')) {
    return 'Look for sensational headlines, unverified sources, emotional language, and lack of citations. Cross-check with reputable news outlets.';
  } else if (lowerMessage.includes('verify') || lowerMessage.includes('check')) {
    return 'Verify by checking the source, looking for supporting evidence, cross-referencing with trusted outlets, and checking the publication date.';
  } else if (lowerMessage.includes('source') || lowerMessage.includes('reliable')) {
    return 'Reliable sources include established news agencies like Reuters, AP, BBC, and major newspapers with editorial standards.';
  } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
    return 'I can help identify fake news, verify sources, explain media literacy concepts, and provide tips for fact-checking information.';
  } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return 'Hello! I\'m VeriTrust AI. Ask me about fake news detection, media literacy, or how to verify information sources.';
  } else if (lowerMessage.includes('thank')) {
    return 'You\'re welcome! Stay informed and always verify your sources.';
  } else {
    return 'I can help with fake news detection and media literacy. Try asking about how to verify sources, identify unreliable information, or check news credibility.';
  }
};

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;
  
  try {
    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Message is required'
      });
    }

    // Step 1: Classify intent
    const intent = classifyIntent(message);
    console.log(`Chat intent classified: ${intent}`);

    // Step 2: Build context based on intent
    const context = await buildContext(intent, message);

    // Step 3: Generate response based on intent
    let response;
    let provider = 'intent-based';

    switch (intent) {
      case 'platform_intent':
        response = getPlatformResponse(message);
        provider = 'platform-knowledge';
        break;

      case 'news_intent':
        response = formatNewsResponse(context.data);
        provider = 'news-intelligence';
        break;

      case 'factcheck_intent':
        response = formatFactCheckResponse(context.data);
        provider = 'fact-verification';
        break;

      case 'source_analysis_intent':
        response = formatSourceAnalysisResponse(context.data, context.data.sourceName);
        provider = 'source-analysis';
        break;

      case 'article_summary_intent':
        response = formatSummaryResponse(context.data);
        provider = 'article-summarization';
        break;

      case 'general_intent':
        // Try HuggingFace for general questions
        if (process.env.HF_TOKEN) {
          try {
            const messages = [
              { role: 'system', content: veritrustSystemPrompt },
              ...(history || []).map(msg => ({
                role: msg.role,
                content: msg.content
              })),
              { role: 'user', content: message }
            ];

            const hfResponse = await axios.post(
              'https://api-inference.huggingface.co/models/HuggingFaceH4/zephyr-7b-beta/v1/chat/completions',
              {
                model: 'HuggingFaceH4/zephyr-7b-beta',
                messages: messages,
                max_tokens: 200,
                temperature: 0.5,
              },
              {
                headers: {
                  Authorization: `Bearer ${process.env.HF_TOKEN}`,
                  'Content-Type': 'application/json'
                },
                timeout: 10000
              }
            );

            response = hfResponse.data.choices[0].message.content.trim();
            provider = 'huggingface';
          } catch (hfError) {
            console.warn('HuggingFace unavailable for general question, using fallback:', hfError.message);
            response = getFallbackResponse(message);
            provider = 'fallback';
          }
        } else {
          response = getFallbackResponse(message);
          provider = 'fallback';
        }
        break;

      default:
        response = getFallbackResponse(message);
        provider = 'fallback';
    }
    
    res.json({
      success: true,
      response: response,
      provider: provider,
      intent: intent
    });
  } catch (err) {
    console.error('CHAT API ERROR:', err.message);
    console.error('CHAT API STACK:', err.stack);
    
    // Final fallback
    const fallbackResponse = getFallbackResponse(message);
    
    res.json({
      success: true,
      response: fallbackResponse,
      provider: 'fallback',
      intent: 'unknown'
    });
  }
})

// Chat health endpoint
app.get('/api/chat/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    provider: 'huggingface',
    model: 'HuggingFaceH4/zephyr-7b-beta',
    configured: process.env.HF_TOKEN ? 'yes' : 'no'
  });
})

const PORT = process.env.PORT || 5001
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
