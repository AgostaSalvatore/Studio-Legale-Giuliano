"use client";

export default function Contatti() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Funzionalità di invio in fase di implementazione.");
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 0' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Contatti</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', lineHeight: '1.8' }}>
          Siamo a tua disposizione per qualsiasi richiesta di assistenza o consulenza legale. 
          Compila il modulo o vienici a trovare presso la nostra sede di Siracusa.
        </p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
        <div className="card">
          <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: 'var(--primary-color)' }}>Inviaci un messaggio</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <input type="text" placeholder="Nome e Cognome" style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }} required />
            <input type="email" placeholder="E-mail" style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }} required />
            <input type="text" placeholder="Oggetto" style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }} required />
            <textarea placeholder="Il tuo messaggio" rows={6} style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '1rem', outline: 'none', resize: 'vertical' }} required></textarea>
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Invia Messaggio</button>
          </form>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: 'var(--primary-color)' }}>Dove Siamo</h2>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h4 style={{ color: 'var(--accent-color)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Sede Principale</h4>
              <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', lineHeight: '1.6' }}>
                Via Nizza n. 16<br />
                96100 Siracusa
              </p>
            </div>
            
            <div>
              <h4 style={{ color: 'var(--accent-color)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Recapiti</h4>
              <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', lineHeight: '1.6' }}>
                T. 0931 22244<br />
                <a href="mailto:avvcvgiuliano@studiolegalegiuliano.it" style={{ color: 'var(--primary-color)', textDecoration: 'underline' }}>avvcvgiuliano@studiolegalegiuliano.it</a>
              </p>
            </div>
            
            <div style={{ width: '100%', height: '250px', backgroundColor: 'var(--border-color)', borderRadius: '12px', overflow: 'hidden', marginTop: 'auto' }}>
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
    </div>
  );
}
