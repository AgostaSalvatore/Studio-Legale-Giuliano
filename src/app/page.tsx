export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        padding: '10rem 0 8rem', 
        textAlign: 'center',
        background: 'radial-gradient(circle at center, rgba(197, 160, 89, 0.05) 0%, transparent 70%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container animate-fade-in">
          <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', letterSpacing: '-1px' }}>
            Eccellenza Legale <br/> 
            <span style={{ color: 'var(--accent-color)' }}>dal 1940</span>
          </h1>
          <p style={{ 
            fontSize: '1.3rem', 
            color: 'var(--text-muted)', 
            maxWidth: '700px', 
            margin: '0 auto 3rem auto',
            lineHeight: '1.8'
          }}>
            Forniamo assistenza e consulenza legale a privati, imprese e associazioni del terzo settore.
            Tradizione, etica e innovazione per tutelare i tuoi diritti.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <a href="/contatti" className="btn-primary">Richiedi Consulenza</a>
            <a href="/lo-studio" className="btn-primary" style={{ background: 'transparent', color: 'var(--primary-color)', border: '2px solid var(--primary-color)', boxShadow: 'none' }}>Scopri lo Studio</a>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--surface-color)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Diritto Civile</h3>
              <p style={{ color: 'var(--text-muted)' }}>Assistenza completa in materia civile, dalla consulenza stragiudiziale al contenzioso presso le giurisdizioni superiori.</p>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Diritto Amministrativo</h3>
              <p style={{ color: 'var(--text-muted)' }}>Consulenza per enti pubblici e privati, appalti, urbanistica e tutela dell'ambiente.</p>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Approccio Etico</h3>
              <p style={{ color: 'var(--text-muted)' }}>Sensibili verso le problematiche etico-sociali, supportiamo progetti formativi per valorizzare il patrimonio culturale.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
