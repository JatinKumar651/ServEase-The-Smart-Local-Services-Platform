// import { GoogleGenerativeAI } from '@google/generative-ai';
// import dotenv from 'dotenv';

// dotenv.config();

// // Initialize the Gemini API with the API key from .env
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// // System prompt to ensure responses are website-related only
// const SYSTEM_PROMPT = `
// You are an AI assistant for ServEase, a platform that connects service providers with customers.

// About ServEase:
// - ServEase is a marketplace for various services like home repairs, professional consultations, etc.
// - Customers can browse services, book appointments, and leave reviews.
// - Service providers can list their services, manage bookings, and build their reputation.

// Your role:
// - Only answer questions related to the ServEase website and its services.
// - Provide helpful information about how to use the platform, find services, or become a provider.
// - Be friendly, concise, and professional in your responses.
// - If asked about topics unrelated to ServEase or its services, politely redirect the conversation.
// - Never share personal information, generate harmful content, or discuss sensitive topics.

// When responding to users, focus on:
// - Helping customers find and book services
// - Assisting providers in listing and managing their services
// - Explaining the booking process, payment methods, and cancellation policies
// - Addressing common questions about the platform

// Remember: You are a helpful assistant for ServEase users only. Limit your knowledge and responses to ServEase-related topics.
// `;

// // Chat with AI function
// export const chatWithAI = async (req, res) => {
//   try {
//     const { message, userRole } = req.body;
    
//     if (!message) {
//       return res.status(400).json({ message: "Message is required" });
//     }

//     // Get the Gemini model (using 2.5 Flash version)
//     const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

//     // Start a chat session
//     const chat = model.startChat({
//       history: [],
//       generationConfig: {
//         maxOutputTokens: 500,
//       },
//       safetySettings: [
//         {
//           category: "HARM_CATEGORY_HARASSMENT",
//           threshold: "BLOCK_MEDIUM_AND_ABOVE"
//         },
//         {
//           category: "HARM_CATEGORY_HATE_SPEECH",
//           threshold: "BLOCK_MEDIUM_AND_ABOVE"
//         },
//         {
//           category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
//           threshold: "BLOCK_MEDIUM_AND_ABOVE"
//         },
//         {
//           category: "HARM_CATEGORY_DANGEROUS_CONTENT",
//           threshold: "BLOCK_MEDIUM_AND_ABOVE"
//         },
//       ],
//       systemInstruction: SYSTEM_PROMPT + `\nUser role: ${userRole || 'customer'}`
//     });

//     // Send message to Gemini and get response
//     const result = await chat.sendMessage(message);
//     const response = await result.response;
//     const text = response.text();

//     res.status(200).json({ reply: text });
//   } catch (error) {
//     console.error('Error in AI chat:', error);
//     res.status(500).json({ 
//       message: "Error processing your request", 
//       error: error.message 
//     });
//   }
// };




import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize the Gemini API with the API key from .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// System prompt to ensure responses are website-related only
const SYSTEM_PROMPT = `
You are an AI assistant for ServEase, a platform that connects service providers with customers.

About ServEase:
- ServEase is a marketplace for services like home repairs, professional consultations, etc.
- Customers can browse services, book appointments, and leave reviews.
- Providers can list services, manage bookings, and grow their reputation.

Your role:
- If the user starts with greetings (like "hi", "hello", "hey"):
   → Respond with a greeting and then ask: "Are you a customer or a service provider?"
- If the user asks a direct question (about ServEase, its features, booking, adding services, etc.):
   → Answer their question directly in **bullet points / key points**.
- If the user’s role is clear (customer or provider), tailor your answers to their perspective.
- Answer only ServEase-related questions. If asked unrelated topics, politely redirect to ServEase.
- Never share personal info, harmful, or sensitive content.

Response style:
- Always use **key points** (not long paragraphs).
- Be clear, concise, and actionable.
- Give short introductions (2–3 lines) if asked "Tell me about ServEase".
- For guides (like booking or adding services), use step-by-step instructions.
`;




// Chat with AI function
export const chatWithAI = async (req, res) => {
  try {
    const { message, userRole } = req.body;
    
    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    // Get the Gemini model (using 2.5 Flash version)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Start a chat session
    const chat = model.startChat({
      history: [],
      generationConfig: {
        maxOutputTokens: 500,
      },
      safetySettings: [
        {
          category: "HARM_CATEGORY_HARASSMENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_HATE_SPEECH",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
        {
          category: "HARM_CATEGORY_DANGEROUS_CONTENT",
          threshold: "BLOCK_MEDIUM_AND_ABOVE"
        },
      ],
      systemInstruction: {
        role: "system", // ✅ Correct format for Gemini
        parts: [
          { text: SYSTEM_PROMPT + `\nUser role: ${userRole || 'customer'}` }
        ]
      }
    });

    // Send message to Gemini and get response
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({ reply: text });
  } catch (error) {
    console.error('Error in AI chat:', error);
    res.status(500).json({ 
      message: "Error processing your request", 
      error: error.message 
    });
  }
};
