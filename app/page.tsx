import Link from 'next/link';

export default function Home() {
  return (
    <main className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: '2rem' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '400px', background: 'radial-gradient(ellipse at top, hsl(var(--primary) / 0.15), transparent 70%)', zIndex: -1 }}></div>
      
      <div>
        <h1 className="heading-1" style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, hsl(var(--foreground)), hsl(var(--primary)))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          ResearchFlow
        </h1>
        <p className="text-muted" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          Streamlining final-year research projects from supervisor matching to final submission.
        </p>
      </div>

      <div className="flex-center" style={{ gap: '1rem' }}>
        <Link href="/auth/login" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
          Get Started
        </Link>
        <Link href="/supervisors" className="btn btn-ghost">
          Browse Supervisors
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', width: '100%', marginTop: '4rem' }}>
        <div className="card">
          <h3 className="heading-3" style={{ marginBottom: '0.5rem' }}>Matching</h3>
          <p className="text-muted">Find the perfect supervisor with our tag-based algorithms.</p>
        </div>
        <div className="card">
          <h3 className="heading-3" style={{ marginBottom: '0.5rem' }}>Tracking</h3>
          <p className="text-muted">Fortnightly logs and progress signatures made digital.</p>
        </div>
        <div className="card">
          <h3 className="heading-3" style={{ marginBottom: '0.5rem' }}>Grading</h3>
          <p className="text-muted">Rubric-based panel review and feedback system.</p>
        </div>
        <div className="card">
          <h3 className="heading-3" style={{ marginBottom: '0.5rem' }}>Connect</h3>
          <p className="text-muted">Integrated chat and notification hub for your group.</p>
        </div>
      </div>
    </main>
  );
}
