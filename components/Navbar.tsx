import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
    const router = useRouter();
    const isAuthPage = router.pathname === '/login' || router.pathname === '/register';

    const handleLogout = async () => {
        await fetch('/api/auth/logout');
        router.push('/login');
    };

    return (
        <nav style={{
            height: 'var(--header-height)',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 1.5rem',
            backgroundColor: 'var(--bg-card)',
            position: 'sticky',
            top: 0,
            zIndex: 10
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                    Partner<span style={{ color: 'var(--primary)' }}>Portal</span>
                </Link>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    {!isAuthPage ? (
                        <button onClick={handleLogout} className="btn" style={{ backgroundColor: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link href="/login" style={{ color: 'var(--text-muted)', marginRight: '1rem' }}>Login</Link>
                            <Link href="/register" style={{ color: 'var(--primary)', fontWeight: '600' }}>Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
