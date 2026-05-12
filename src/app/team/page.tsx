import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Il Team - Studio Legale Giuliano',
};

export default function Team() {
  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 0' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Il Nostro Team</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', lineHeight: '1.8' }}>
          Professionisti di eccellenza, pronti ad offrire consulenza legale specializzata e personalizzata, unendo competenza, etica e dedizione.
        </p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem', justifyContent: 'center' }}>
        <div className="card" style={{ borderTop: '4px solid var(--accent-color)' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--primary-color)', marginBottom: '0.2rem' }}>Avvocato Giuliano</h2>
          <p style={{ color: 'var(--accent-color)', fontWeight: '600', marginBottom: '1.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Fondatore</p>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
            Esperto in Diritto Civile e Amministrativo, con decenni di esperienza nei tribunali. Ha guidato lo studio fornendo consulenza per i principali Enti pubblici e per le più grandi aziende del settore energetico in Sicilia.
          </p>
        </div>
      </div>
    </div>
  );
}
