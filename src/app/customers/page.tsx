import Navigation from '@/components/Navigation';

export default function CustomersPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--background)', color: 'var(--foreground)' }}>
      <Navigation />
      <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem' }}>Customers</h1>
        <div style={{ backgroundColor: 'var(--card)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border)' }}>
          <p style={{ color: 'var(--muted-foreground)' }}>Customer management panel coming soon...</p>
        </div>
      </main>
    </div>
  );
}
