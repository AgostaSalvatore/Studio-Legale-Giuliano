import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aree di Attività - Studio Legale Giuliano',
};

const aree = [
  "Diritto Amministrativo",
  "Diritto Civile",
  "Diritto del Lavoro",
  "Proprietà Intellettuale",
  "Diritto Tributario",
  "Diritto Societario",
  "Diritto di Famiglia",
  "Diritto Ambientale e dell'Energia"
];

export default function AreeDiAttivita() {
  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Aree di Attività</h1>
      <p style={{ color: 'var(--text-light)', marginBottom: '3rem', fontSize: '1.1rem' }}>
        Garantiamo un supporto completo e personalizzato nelle principali branche del diritto, assistendo i clienti in ogni grado di giudizio, anche presso la Corte di Cassazione, la Corte di Giustizia dell'Unione Europea e la Corte Europea dei diritti dell'uomo.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        {aree.map((area, index) => (
          <div key={index} style={{ padding: '2rem', backgroundColor: 'var(--white)', border: '1px solid #eaeaea', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color: 'var(--primary-color)', fontSize: '1.2rem', margin: 0 }}>{area}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
