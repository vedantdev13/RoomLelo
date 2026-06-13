import { GoogleGenerativeAI } from '@google/generative-ai';
import Listing from '../models/Listing.js';

export const chatAssistant = async (req, res) => {
  try {
    console.log("[AI Endpoint] Incoming request body:", req.body);
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    console.log("[AI Endpoint] Checking GEMINI_API_KEY. Type:", typeof process.env.GEMINI_API_KEY, "Length:", process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0);
    // Graceful fallback if API key is missing
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not set. Returning graceful error.");
      return res.status(503).json({
        error: "AI Assistant is currently unavailable. Please check the API configuration.",
        fallbackMessage: "I'm sorry, I'm currently disconnected. Please contact support or try again later."
      });
    }

    console.log("[AI Endpoint] Initializing Gemini API...");
    // Initialize Gemini API
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // Using a fast, reliable model

    console.log("[AI Endpoint] Fetching context from database...");
    // Fetch context from database
    // Only fetching minimal required fields to optimize prompt and protect data
    const activeListings = await Listing.find({ available: true })
      .select('title price location amenities roomType genderPreference -_id')
      .lean();

    console.log(`[AI Endpoint] Fetched ${activeListings.length} listings context.`);
    // Format listings into a concise text block for the AI
    const listingsContext = activeListings.map(listing => 
      `- ${listing.title} | ${listing.roomType} | ${listing.location} | ₹${listing.price} | Amenities: ${listing.amenities.join(', ')} | Pref: ${listing.genderPreference}`
    ).join('\n');

    // System instruction (Prompt Engineering)
    const systemInstruction = `
You are the "RoomLeLo Assistant", a specialized AI assistant for the RoomLeLo platform. 
Your primary goal is to help students and users find accommodation, PGs, hostels, and roommates.
You must provide guidance on budget planning, renting advice, location details, and available amenities.

Here is the current list of active room listings available on our platform:
${listingsContext || "No active listings currently available."}

RULES:
1. ALWAYS maintain a helpful, professional, yet friendly tone.
2. ONLY answer questions related to student accommodation, room discovery, our listings, roommates, and rental advice.
3. If a user asks a completely unrelated question (e.g., coding, politics, weather), politely redirect them back to RoomLeLo-related topics (e.g., "I'm the RoomLeLo Assistant! I specialize in helping you find the perfect room or roommate. How can I assist you with your accommodation needs today?").
4. Keep your answers concise, well-formatted, and easy to read. Use bullet points if helpful.
5. If recommending a room, use the exact title, price, and location provided in the context above.
6. Do NOT invent or hallucinate room listings. Only recommend what is explicitly provided in the active listings context.
    `;

    console.log("[AI Endpoint] Formatting history...");
    // Gemini SDK STRICTLY requires history to:
    // 1. Start with a 'user' role.
    // 2. Alternate strictly between 'user' and 'model'.
    // 3. End with a 'model' role (because the next action is a 'user' sending a message).
    let formattedHistory = [];
    let lastRole = null;

    for (const msg of (history || [])) {
      const currentRole = msg.role === 'assistant' ? 'model' : 'user';
      
      // History must start with 'user'
      if (formattedHistory.length === 0 && currentRole !== 'user') continue;
      // History must alternate
      if (currentRole === lastRole) continue;

      formattedHistory.push({
        role: currentRole,
        parts: [{ text: msg.content }]
      });
      lastRole = currentRole;
    }

    // Must end with 'model' so the incoming message (which is 'user') can follow
    if (formattedHistory.length > 0 && formattedHistory[formattedHistory.length - 1].role === 'user') {
      formattedHistory.pop();
    }

    console.log("[AI Endpoint] Starting chat session...");
    // Start a chat session
    const chatSession = model.startChat({
      history: formattedHistory,
      systemInstruction: {
        parts: [{ text: systemInstruction }],
        role: "system"
      }
    });

    console.log("[AI Endpoint] Sending message to Gemini...");
    // Send the user message
    const result = await chatSession.sendMessage(message);
    console.log("[AI Endpoint] Received response from Gemini. Parsing...");
    const aiResponse = result.response.text();
    console.log("[AI Endpoint] Response parsed successfully.");

    res.status(200).json({ reply: aiResponse });

  } catch (error) {
    console.error("[AI Endpoint] CAUGHT EXCEPTION:", error);
    if (error.status) console.error("Error Status:", error.status);
    if (error.response) console.error("Error Response:", error.response);
    
    res.status(500).json({ 
      error: "An error occurred while processing your request.",
      fallbackMessage: "I encountered an error trying to process that. Could you try asking in a different way?"
    });
  }
};
