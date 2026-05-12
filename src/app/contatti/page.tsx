"use client";

export default function Contatti() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Connect to backend API route for email sending
    alert("Funzionalità di invio in fase di implementazione.");
  };

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Contatti</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Inviaci un messaggio</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input type="text" placeholder="Nome e Cognome" style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} required />
            <input type="email" placeholder="E-mail" style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} required />
            <input type="text" placeholder="Oggetto" style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} required />
            <textarea placeholder="Il tuo messaggio" rows={5} style={{ padding: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} required></textarea>
            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>Invia Messaggio</button>
          </form>
        </div>

        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Dove Siamo</h2>
          <p style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>
            <strong>Studio Legale Giuliano</strong><br />
            Via Nizza n. 16<br />
            96100 Siracusa<br />
            T. 0931 22244<br />
            Email: <a href="mailto:avvcvgiuliano@studiolegalegiuliano.it" style={{ color: 'var(--accent-color)' }}>avvcvgiuliano@studiolegalegiuliano.it</a>
          </p>
          <div style={{ width: '100%', height: '300px', backgroundColor: '#eee', borderRadius: '8px', overflow: 'hidden' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.733075249429!2d15.29565111530751!3d37.06014497989531!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1313cf2d0e72f9a7%3A0x19a79c93f0b2f8!2sVia%20Nizza%2C%2016%2C%2096100%20Siracusa%20SR!5e0!3m2!1sit!2sit!4v1683884849318!5m2!1sit!2sit" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
