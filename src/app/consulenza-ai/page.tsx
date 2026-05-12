"use client";

import { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

export default function ConsulenzaAI() {
  const [messages, setMessages] = useState<{role: 'user'|'model', content: string}[]>([
    { role: 'model', content: 'Salve, sono l\'assistente virtuale dello Studio Legale Giuliano. Come posso aiutarla oggi? Può descrivermi brevemente il suo problema legale.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
    const text = messages.map(m => `${m.role === 'user' ? 'Cliente' : 'AI'}: ${m.content}`).join('\\n\\n');
    window.location.href = `mailto:avvcvgiuliano@studiolegalegiuliano.it?subject=Resoconto Consulenza AI&body=${encodeURIComponent(text)}`;
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 0', maxWidth: '900px' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Assistente AI ✨</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Usa questa chat per descrivere preliminarmente il tuo problema. 
          Al termine, potrai inviare un resoconto direttamente ai nostri avvocati per un'analisi approfondita.
        </p>
      </div>

      <div className="card" style={{ padding: '0', display: 'flex', flexDirection: 'column', height: '600px', overflow: 'hidden' }}>
        
        {/* Chat Area */}
        <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{ 
              alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              backgroundColor: msg.role === 'user' ? 'var(--primary-color)' : 'var(--surface-color)',
              color: msg.role === 'user' ? '#fff' : 'var(--text-main)',
              padding: '1rem 1.5rem',
              borderRadius: msg.role === 'user' ? '20px 20px 0 20px' : '20px 20px 20px 0',
              maxWidth: '75%',
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
              border: msg.role === 'model' ? '1px solid var(--border-color)' : 'none',
              whiteSpace: 'pre-wrap',
              lineHeight: '1.6'
            }}>
              {msg.content}
            </div>
          ))}
          {loading && (
            <div style={{ 
              alignSelf: 'flex-start', 
              backgroundColor: 'var(--surface-color)', 
              padding: '1rem 1.5rem', 
              borderRadius: '20px 20px 20px 0', 
              color: 'var(--text-muted)',
              border: '1px solid var(--border-color)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
            }}>
              <span className="typing-dot">.</span><span className="typing-dot">.</span><span className="typing-dot">.</span>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} style={{ display: 'flex', padding: '1.5rem', backgroundColor: 'var(--surface-color)', borderTop: '1px solid var(--border-color)', gap: '1rem' }}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Scrivi il tuo messaggio qui..." 
            style={{ flex: 1, padding: '1rem 1.5rem', borderRadius: '30px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }} 
            disabled={loading}
          />
          <button type="submit" disabled={loading || !input.trim()} className="btn-primary" style={{ padding: '0 2rem', borderRadius: '30px', margin: 0 }}>
            Invia
          </button>
        </form>
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <button onClick={handleResoconto} className="btn-primary" style={{ backgroundColor: 'var(--primary-light)', backgroundImage: 'none' }}>
          📧 Invia resoconto allo Studio
        </button>
      </div>
    </div>
  );
}
