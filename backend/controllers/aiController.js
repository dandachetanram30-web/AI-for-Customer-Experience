import { GoogleGenAI } from '@google/genai';
import Product from '../models/Product.js';
import ChatHistory from '../models/ChatHistory.js';

// Fallback AI generator when API limit or error occurs
const generateFallbackResponse = (message, products) => {
  const lowerMsg = message.toLowerCase();
  const matchedProducts = products.filter(p => 
    lowerMsg.includes(p.name.toLowerCase()) || 
    lowerMsg.includes(p.category.toLowerCase()) ||
    p.tags.some(tag => lowerMsg.includes(tag.toLowerCase()))
  );

  if (matchedProducts.length > 0) {
    const p = matchedProducts[0];
    return `Based on your request, I highly recommend checking out **${p.name}** in our ${p.category} collection ($${p.price.toFixed(2)}). ${p.description}`;
  }

  if (products.length > 0) {
    const topProduct = products[0];
    return `Hello! SmartSupport AI is here to assist you. Explore our top item, **${topProduct.name}** ($${topProduct.price.toFixed(2)}) rated ${topProduct.rating}/5 stars! How else may I help you today?`;
  }

  return "Thank you for reaching out to SmartSupport AI! How can I assist you with our products and services today?";
};

export const chat = async (req, res) => {
  try {
    const { message, context } = req.body;
    const userId = req.user._id;

    if (!message || message.trim() === '') {
      return res.status(400).json({ success: false, message: 'Message content is required' });
    }

    // Retrieve active product catalog
    const products = await Product.find({});

    // Retrieve or initialize chat history
    let chatRecord = await ChatHistory.findOne({ userId });
    if (!chatRecord) {
      chatRecord = await ChatHistory.create({ userId, messages: [] });
    }

    // Format products for AI context
    const catalogContext = products.map(p => 
      `- ID: ${p._id} | Name: ${p.name} | Category: ${p.category} | Price: $${p.price} | Rating: ${p.rating}/5 | Stock: ${p.stock} | Tags: ${p.tags.join(', ')}`
    ).join('\n');

    // Format recent chat history (last 6 messages)
    const recentHistory = chatRecord.messages.slice(-6).map(m => 
      `${m.sender.toUpperCase()}: ${m.text}`
    ).join('\n');

    const prompt = `You are SmartSupport AI, an expert e-commerce customer experience assistant.
User Name: ${req.user.name}
User Role: ${req.user.role}

Product Catalog:
${catalogContext || 'No products currently in stock.'}

Recent Conversation History:
${recentHistory || 'No previous history.'}

Customer's Query: "${message}"
Additional Context: ${context || 'None'}

Instructions:
1. Provide a friendly, polite, professional, and personalized response.
2. Recommend relevant products from the Product Catalog if applicable, mentioning product names and prices.
3. Be concise yet helpful. Answer questions directly.`;

    let botText = '';

    try {
      const apiKey = process.env.AI_API_KEY;
      if (apiKey && apiKey !== 'your_google_genai_api_key_here') {
        const ai = new GoogleGenAI({ apiKey });
        const aiResponse = await ai.models.generateContent({
          model: 'gemini-2.0-flash',
          contents: prompt,
        });

        if (aiResponse && aiResponse.text) {
          botText = aiResponse.text;
        }
      }
    } catch (genAiError) {
      console.warn('Gemini API notice (using intelligent fallback):', genAiError.message);
    }

    if (!botText) {
      botText = generateFallbackResponse(message, products);
    }

    // Save messages to ChatHistory
    chatRecord.messages.push({ sender: 'user', text: message, timestamp: new Date() });
    chatRecord.messages.push({ sender: 'bot', text: botText, timestamp: new Date() });
    await chatRecord.save();

    // Identify recommended products based on bot response or query keywords
    const recommendedProducts = products.filter(p => 
      botText.toLowerCase().includes(p.name.toLowerCase()) || 
      message.toLowerCase().includes(p.category.toLowerCase()) ||
      p.tags.some(tag => message.toLowerCase().includes(tag.toLowerCase()))
    ).slice(0, 3);

    return res.status(200).json({
      success: true,
      data: {
        response: botText,
        recommendedProducts,
        history: chatRecord.messages,
      },
    });

  } catch (error) {
    console.error('AI Chat Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error processing AI chat request',
    });
  }
};

export const getRecommendations = async (req, res) => {
  try {
    const userId = req.user._id;
    const products = await Product.find({});
    const chatRecord = await ChatHistory.findOne({ userId });

    if (!products.length) {
      return res.status(200).json({ success: true, recommendations: [] });
    }

    // If user has chat history, try to extract interest tags
    let userInterests = [];
    if (chatRecord && chatRecord.messages.length > 0) {
      const allText = chatRecord.messages.map(m => m.text).join(' ').toLowerCase();
      userInterests = products.filter(p => 
        allText.includes(p.category.toLowerCase()) ||
        p.tags.some(tag => allText.includes(tag.toLowerCase()))
      );
    }

    // Priority: matched products -> top rated products
    let recommendations = [...userInterests];
    if (recommendations.length < 3) {
      const topRated = products.sort((a, b) => b.rating - a.rating);
      for (const p of topRated) {
        if (!recommendations.some(item => item._id.toString() === p._id.toString())) {
          recommendations.push(p);
        }
        if (recommendations.length >= 4) break;
      }
    }

    return res.status(200).json({
      success: true,
      data: {
        recommendations: recommendations.slice(0, 4),
        user: req.user.name,
      },
    });
  } catch (error) {
    console.error('AI Recommendations Error:', error);
    return res.status(500).json({ success: false, message: 'Failed to generate recommendations' });
  }
};
