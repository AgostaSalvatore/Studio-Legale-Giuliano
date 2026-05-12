import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Il Team - Studio Legale Giuliano',
};

export default function Team() {
  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Il Team</h1>
      <p style={{ color: 'var(--text-light)', marginBottom: '3rem', fontSize: '1.1rem' }}>
        Il nostro team è composto da professionisti di eccellenza, pronti ad offrire consulenza legale specializzata e personalizzata.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ padding: '2rem', backgroundColor: 'var(--white)', border: '1px solid #eaeaea', borderRadius: '8px' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Avvocato Giuliano</h2>
          <p style={{ color: 'var(--accent-color)', fontWeight: 'bold', marginBottom: '1rem' }}>Fondatore</p>
          <p style={{ color: 'var(--text-light)' }}>
            Esperto in Diritto Civile e Amministrativo, con decenni di esperienza nei tribunali e consulenza per Enti pubblici e grandi aziende.
          </p>
        </div>
      </div>
    </div>
  );
}
