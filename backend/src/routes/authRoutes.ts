import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    const {fullName, username, email, password} = req.body;

    const hashedPassword = bcrypt.hashSync(password, 10);

    try {
        const user = await prisma.user.create({
            data: {
                fullName,
                username,
                email,
                passwordHash: hashedPassword
            }
        });



        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET as string, { expiresIn: '24h' });

        res.status(201).json({ message: 'User registered successfully', user, token });

    } catch (err) {
        console.error('Error registering user:', err);
        res.status(501).json({ error: 'Internal server error' });
    }
    
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);

        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET as string, { expiresIn: '24h' });

        res.json({ message: 'Login successful', user, token });

    } catch (err) {
        console.error('Error logging in user:', err);
        res.status(501).json({ error: 'Internal server error' });
    }
});

export default  router;


