import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    
    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    // Convert messages to Gemini format
    const history = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));
    
    const lastMessage = messages[messages.length - 1].content;
    
    const chat = model.startChat({
      history,
      systemInstruction: "Sei un assistente AI dello Studio Legale Giuliano. Il tuo scopo è rispondere a domande semplici di natura legale per indirizzare il cliente, e raccogliere informazioni per preparare un resoconto per gli avvocati. Mantieni un tono professionale, empatico e rassicurante. Avvisa sempre che le tue risposte non sostituiscono una consulenza legale formale.",
    });

    const result = await chat.sendMessage(lastMessage);
    const responseText = result.response.text();

    return NextResponse.json({ message: responseText });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json({ error: 'Errore durante la generazione della risposta.' }, { status: 500 });
  }
}
