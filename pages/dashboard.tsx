import { GetServerSideProps } from 'next';
import { parse } from 'cookie';
import Navbar from '@/components/Navbar';
import Head from 'next/head';
import Link from 'next/link';
import db from '@/lib/db';

interface User {
    id: number;
    name: string;
    role: string;
}

interface Customer {
    id: number;
    company_name: string;
    contact_name: string;
    email: string;
    status: string;
    created_at: string;
}

interface DashboardProps {
    user: User;
    customers: Customer[];
}

export default function Dashboard({ user, customers }: DashboardProps) {
    return (
        <>
            <Head>
                <title>Dashboard - Partner Portal</title>
            </Head>
            <Navbar />
            <div className="container" style={{ marginTop: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h1>Welcome, {user.name}</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage your customer claims</p>
                    </div>
                    <Link href="/customers/new" className="btn btn-primary">
                        Claim New Customer
                    </Link>
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Your Customers</h3>

                    {customers.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                            <p>No customers claimed yet.</p>
                            <Link href="/customers/new" style={{ color: 'var(--primary)', marginTop: '0.5rem', display: 'inline-block' }}>
                                Start claiming now
                            </Link>
                        </div>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Company</th>
                                        <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Contact</th>
                                        <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Status</th>
                                        <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customers.map((customer) => (
                                        <tr key={customer.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '1rem' }}>{customer.company_name}</td>
                                            <td style={{ padding: '1rem' }}>
                                                <div>{customer.contact_name}</div>
                                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{customer.email}</div>
                                            </td>
                                            <td style={{ padding: '1rem' }}>
                                                <span style={{
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '999px',
                                                    fontSize: '0.85rem',
                                                    backgroundColor: customer.status === 'approved' ? 'rgba(16, 185, 129, 0.1)' : customer.status === 'rejected' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                                                    color: customer.status === 'approved' ? 'var(--success)' : customer.status === 'rejected' ? 'var(--error)' : 'var(--warning)'
                                                }}>
                                                    {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                                                </span>
                                            </td>
                                            <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>
                                                {new Date(customer.created_at).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
    const cookies = parse(context.req.headers.cookie || '');
    const auth = cookies.auth ? JSON.parse(cookies.auth) : null;

    if (!auth) {
        return {
            redirect: {
                destination: '/login',
                permanent: false,
            },
        };
    }

    if (auth.role !== 'partner') {
        return {
            redirect: {
                destination: '/admin',
                permanent: false,
            },
        };
    }

    // Fetch customers directly from DB for SSR
    const stmt = db.prepare('SELECT * FROM customers WHERE partner_id = ? ORDER BY created_at DESC');
    const customers = stmt.all(auth.id);

    // Serialize dates if needed (better-sqlite3 returns strings for DATETIME usually, but let's be safe if it returns Date objects)
    // Actually better-sqlite3 returns strings for DATETIME by default if not configured otherwise.
    // But Next.js serialization might complain if it's not a string.

    return {
        props: {
            user: auth,
            customers: JSON.parse(JSON.stringify(customers)),
        },
    };
};
