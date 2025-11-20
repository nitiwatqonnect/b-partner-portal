import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>B2B Partner Portal</title>
        <meta name="description" content="Manage your B2B customers efficiently." />
      </Head>

      <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <h1 style={{ fontSize: '4rem', fontWeight: '800', background: 'linear-gradient(to right, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '1.5rem' }}>
          Partner Portal
        </h1>

        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '3rem' }}>
          The exclusive platform for our distribution partners. Register customers, track claims, and grow your business with our "First Claim" advantage system.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link href="/login" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Login
          </Link>
          <Link href="/register" className="btn" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', color: 'var(--text-main)', fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Become a Partner
          </Link>
        </div>

        <div style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', width: '100%' }}>
          <div className="card">
            <h3 style={{ color: 'var(--primary)' }}>Claim Customers</h3>
            <p style={{ color: 'var(--text-muted)' }}>Register your leads first to lock them in as your exclusive customers.</p>
          </div>
          <div className="card">
            <h3 style={{ color: 'var(--success)' }}>Fast Approval</h3>
            <p style={{ color: 'var(--text-muted)' }}>Get quick feedback from our admin team on your customer registrations.</p>
          </div>
          <div className="card">
            <h3 style={{ color: 'var(--accent)' }}>Track Progress</h3>
            <p style={{ color: 'var(--text-muted)' }}>Monitor your portfolio and status updates in real-time.</p>
          </div>
        </div>
      </div>
    </>
  );
}
