import type { NextApiRequest, NextApiResponse } from 'next';
import db from '@/lib/db';
import { parse } from 'cookie';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    const cookies = parse(req.headers.cookie || '');
    const auth = cookies.auth ? JSON.parse(cookies.auth) : null;

    if (!auth) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    if (req.method === 'POST') {
        // Create new customer claim
        if (auth.role !== 'partner') {
            return res.status(403).json({ message: 'Only partners can claim customers' });
        }

        const { company_name, contact_name, email } = req.body;

        if (!company_name || !contact_name || !email) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        try {
            // Attempt to insert directly, letting DB handle uniqueness
            const stmt = db.prepare('INSERT INTO customers (partner_id, company_name, contact_name, email) VALUES (?, ?, ?, ?)');
            const info = stmt.run(auth.id, company_name, contact_name, email);

            res.status(201).json({ message: 'Customer claimed successfully', customerId: info.lastInsertRowid });
        } catch (error: any) {
            if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
                return res.status(409).json({ message: 'Customer with this email has already been claimed.' });
            }
            console.error(error);
            res.status(500).json({ message: 'Internal server error' });
        }
    } else if (req.method === 'GET') {
        // List customers
        try {
            if (auth.role === 'admin') {
                // Admin sees all
                const stmt = db.prepare(`
          SELECT c.*, u.name as partner_name 
          FROM customers c 
          JOIN users u ON c.partner_id = u.id 
          ORDER BY c.created_at DESC
        `);
                const customers = stmt.all();
                res.status(200).json({ customers });
            } else {
                // Partner sees their own
                const stmt = db.prepare('SELECT * FROM customers WHERE partner_id = ? ORDER BY created_at DESC');
                const customers = stmt.all(auth.id);
                res.status(200).json({ customers });
            }
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Internal server error' });
        }
    } else {
        res.status(405).json({ message: 'Method not allowed' });
    }
}
