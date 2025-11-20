import type { NextApiRequest, NextApiResponse } from 'next';
import db from '@/lib/db';
import { parse } from 'cookie';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    const cookies = parse(req.headers.cookie || '');
    const auth = cookies.auth ? JSON.parse(cookies.auth) : null;

    if (!auth) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    if (auth.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden' });
    }

    const { id } = req.query;

    if (req.method === 'PUT') {
        const { status } = req.body;

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        try {
            const stmt = db.prepare('UPDATE customers SET status = ? WHERE id = ?');
            const info = stmt.run(status, id);

            if (info.changes === 0) {
                return res.status(404).json({ message: 'Customer not found' });
            }

            res.status(200).json({ message: 'Status updated successfully' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Internal server error' });
        }
    } else {
        res.status(405).json({ message: 'Method not allowed' });
    }
}
