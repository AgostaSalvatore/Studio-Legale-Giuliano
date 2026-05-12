"use client";

import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

export default function ConsulenzaAI() {
  const [messages, setMessages] = useState<{role: 'user'|'model', content: string}[]>([
    { role: 'model', content: 'Salve, sono l\'assistente virtuale dello Studio Legale Giuliano. Come posso aiutarla oggi? Può descrivermi brevemente il suo problema legale.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user' as const, content: input };
    const newMessages = [...messages, userMessage];
    
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      if (!apiKey) throw new Error("API Key mancante");

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const history = newMessages.slice(0, -1).map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      }));
      
      const chat = model.startChat({
        history,
        systemInstruction: "Sei un assistente AI dello Studio Legale Giuliano. Il tuo scopo è rispondere a domande semplici di natura legale per indirizzare il cliente, e raccogliere informazioni per preparare un resoconto per gli avvocati. Mantieni un tono professionale, empatico e rassicurante. Avvisa sempre che le tue risposte non sostituiscono una consulenza legale formale.",
      });

      const result = await chat.sendMessage(input);
      const responseText = result.response.text();

      setMessages(prev => [...prev, { role: 'model', content: responseText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: 'Errore di comunicazione col server AI.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleResoconto = () => {
    // In un'app reale questo aprirebbe un mailto
    const text = messages.map(m => `${m.role === 'user' ? 'Cliente' : 'AI'}: ${m.content}`).join('\\n');
    window.location.href = `mailto:avvcvgiuliano@studiolegalegiuliano.it?subject=Resoconto Consulenza AI&body=${encodeURIComponent(text)}`;
  };

  return (
    <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>Assistente AI Iniziale</h1>
      <p style={{ color: 'var(--text-light)', marginBottom: '2rem', textAlign: 'center' }}>
        Usa questa chat per descrivere preliminarmente il tuo problema. 
        Al termine, potrai inviare un resoconto direttamente ai nostri avvocati per un'analisi più approfondita.
      </p>

      <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '600px' }}>
        
        <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', backgroundColor: '#f9f9f9', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ 
              alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: msg.role === 'user' ? 'var(--primary-color)' : '#e0e0e0',
              color: msg.role === 'user' ? '#fff' : '#333',
              padding: '0.8rem 1.2rem',
              borderRadius: '16px',
              maxWidth: '80%',
              whiteSpace: 'pre-wrap'
            }}>
              {msg.content}
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', backgroundColor: '#e0e0e0', padding: '0.8rem 1.2rem', borderRadius: '16px', color: '#333' }}>
              Sto scrivendo...
            </div>
          )}
        </div>

        <form onSubmit={handleSend} style={{ display: 'flex', padding: '1rem', backgroundColor: '#fff', borderTop: '1px solid #ccc', gap: '0.5rem' }}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Scrivi il tuo messaggio qui..." 
            style={{ flex: 1, padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} 
          />
          <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>Invia</button>
        </form>
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button onClick={handleResoconto} className="btn-primary" style={{ backgroundColor: 'var(--primary-color)' }}>
          Invia resoconto allo Studio
        </button>
      </div>
    </div>
  );
}
