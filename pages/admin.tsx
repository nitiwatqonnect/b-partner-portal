import { GetServerSideProps } from 'next';
import { parse } from 'cookie';
import Navbar from '@/components/Navbar';
import Head from 'next/head';
import { useState } from 'react';
import { useRouter } from 'next/router';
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
    partner_name: string;
}

interface AdminProps {
    user: User;
    customers: Customer[];
}

export default function Admin({ user, customers: initialCustomers }: AdminProps) {
    const router = useRouter();
    const [customers, setCustomers] = useState(initialCustomers);

    const handleStatusUpdate = async (id: number, status: 'approved' | 'rejected') => {
        try {
            const res = await fetch(`/api/customers/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status }),
            });

            if (res.ok) {
                // Update local state
                setCustomers(customers.map(c => c.id === id ? { ...c, status } : c));
            } else {
                alert('Failed to update status');
            }
        } catch (error) {
            console.error(error);
            alert('An error occurred');
        }
    };

    const pendingCustomers = customers.filter(c => c.status === 'pending');
    const processedCustomers = customers.filter(c => c.status !== 'pending');

    return (
        <>
            <Head>
                <title>Admin Dashboard - Partner Portal</title>
            </Head>
            <Navbar />
            <div className="container" style={{ marginTop: '2rem' }}>
                <h1>Admin Dashboard</h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage customer claims</p>

                <div style={{ marginTop: '2rem' }}>
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem', color: 'var(--warning)' }}>Pending Approvals</h3>

                        {pendingCustomers.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)' }}>No pending claims.</p>
                        ) : (
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Partner</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Company</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Contact</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Date</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pendingCustomers.map((customer) => (
                                            <tr key={customer.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                                <td style={{ padding: '1rem' }}>{customer.partner_name}</td>
                                                <td style={{ padding: '1rem' }}>{customer.company_name}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <div>{customer.contact_name}</div>
                                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{customer.email}</div>
                                                </td>
                                                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>
                                                    {new Date(customer.created_at).toLocaleDateString()}
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        <button
                                                            onClick={() => handleStatusUpdate(customer.id, 'approved')}
                                                            className="btn"
                                                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', backgroundColor: 'var(--success)', color: 'white' }}
                                                        >
                                                            Approve
                                                        </button>
                                                        <button
                                                            onClick={() => handleStatusUpdate(customer.id, 'rejected')}
                                                            className="btn"
                                                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', backgroundColor: 'var(--error)', color: 'white' }}
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem' }}>History</h3>

                        {processedCustomers.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)' }}>No history yet.</p>
                        ) : (
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Partner</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Company</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Status</th>
                                            <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {processedCustomers.map((customer) => (
                                            <tr key={customer.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                                <td style={{ padding: '1rem' }}>{customer.partner_name}</td>
                                                <td style={{ padding: '1rem' }}>{customer.company_name}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span style={{
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '999px',
                                                        fontSize: '0.85rem',
                                                        backgroundColor: customer.status === 'approved' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                        color: customer.status === 'approved' ? 'var(--success)' : 'var(--error)'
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

    if (auth.role !== 'admin') {
        return {
            redirect: {
                destination: '/dashboard',
                permanent: false,
            },
        };
    }

    // Fetch all customers with partner info
    const stmt = db.prepare(`
    SELECT c.*, u.name as partner_name 
    FROM customers c 
    JOIN users u ON c.partner_id = u.id 
    ORDER BY c.created_at DESC
  `);
    const customers = stmt.all();

    return {
        props: {
            user: auth,
            customers: JSON.parse(JSON.stringify(customers)),
        },
    };
};
