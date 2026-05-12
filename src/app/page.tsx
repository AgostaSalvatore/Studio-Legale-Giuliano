export default function Home() {
  return (
    <div className="container">
      <section style={{ padding: '6rem 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Assistenza e Consulenza Legale d'Eccellenza</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-light)', maxWidth: '800px', margin: '0 auto 2.5rem auto' }}>
          Fondato nel 1940, lo Studio legale Giuliano fornisce assistenza e consulenza legale a privati, imprese e associazioni del terzo settore in materia di diritto amministrativo e di diritto civile.
        </p>
        <a href="/contatti" className="btn-primary">Richiedi una Consulenza</a>
      </section>
    </div>
  );
}
