import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Aree di Attività - Studio Legale Giuliano',
};

const aree = [
  { title: "Diritto Amministrativo", icon: "🏛️" },
  { title: "Diritto Civile", icon: "⚖️" },
  { title: "Diritto del Lavoro", icon: "💼" },
  { title: "Proprietà Intellettuale", icon: "💡" },
  { title: "Diritto Tributario", icon: "📊" },
  { title: "Diritto Societario", icon: "🏢" },
  { title: "Diritto di Famiglia", icon: "👨‍👩‍👧‍👦" },
  { title: "Diritto Ambientale", icon: "🌿" }
];

export default function AreeDiAttivita() {
  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 0' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Aree di Attività</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', lineHeight: '1.8' }}>
          Garantiamo un supporto completo e personalizzato nelle principali branche del diritto, assistendo i clienti in ogni grado di giudizio, anche presso la Corte di Cassazione e le Corti Europee.
        </p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {aree.map((area, index) => (
          <div key={index} className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '3rem 2rem' }}>
            <span style={{ fontSize: '3rem', marginBottom: '1rem' }}>{area.icon}</span>
            <h3 style={{ color: 'var(--primary-color)', fontSize: '1.3rem', margin: 0 }}>{area.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
