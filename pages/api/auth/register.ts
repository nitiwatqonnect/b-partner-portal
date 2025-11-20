import type { NextApiRequest, NextApiResponse } from 'next';
import db from '@/lib/db';
import bcrypt from 'bcryptjs';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { username, password, name } = req.body;

    if (!username || !password || !name) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
        // Check if user already exists
        const checkStmt = db.prepare('SELECT id FROM users WHERE username = ?');
        const existingUser = checkStmt.get(username);

        if (existingUser) {
            return res.status(409).json({ message: 'Username already taken' });
        }

        const hashedPassword = bcrypt.hashSync(password, 10);
        const role = 'partner'; // Default role for self-registration

        const insertStmt = db.prepare('INSERT INTO users (username, password, role, name) VALUES (?, ?, ?, ?)');
        const info = insertStmt.run(username, hashedPassword, role, name);

        res.status(201).json({ message: 'User created successfully', userId: info.lastInsertRowid });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}
