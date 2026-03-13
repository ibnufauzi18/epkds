const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../utils/db');

const register = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);

        // Create new user
        const newUser = await prisma.user.create({
            data: {
                email,
                password_hash,
                role: role || 'EMPLOYEE'
            }
        });

        res.status(201).json({ message: 'User registered successfully', userId: newUser.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const payload = {
            id: user.id,
            email: user.email,
            role: user.role,
            employee_id: user.employee_id
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({ token, user: { id: user.id, email: user.email, role: user.role, employee_id: user.employee_id } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const userId = req.user.id;

        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) return res.status(404).json({ error: 'User not found' });

        const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
        if (!isMatch) return res.status(400).json({ error: 'Incorrect current password' });

        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(newPassword, salt);

        await prisma.user.update({
            where: { id: userId },
            data: { password_hash }
        });

        res.json({ message: 'Password updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error changing password' });
    }
};

const { OAuth2Client } = require('google-auth-library');
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID_HERE');

const googleLogin = async (req, res) => {
    try {
        const { credential } = req.body;
        if (!credential) {
            return res.status(400).json({ error: 'Google credential missing' });
        }

        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID_HERE',
        });
        
        const payload = ticket.getPayload();
        const email = payload.email;
        const google_id = payload.sub;

        let user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            // Register new user via Google
            user = await prisma.user.create({
                data: {
                    email,
                    google_id,
                    role: 'EMPLOYEE' // Default role
                }
            });
        } else if (!user.google_id) {
            // Link existing account with Google
            user = await prisma.user.update({
                where: { id: user.id },
                data: { google_id }
            });
        }

        const jwtPayload = {
            id: user.id,
            email: user.email,
            role: user.role,
            employee_id: user.employee_id
        };

        const token = jwt.sign(jwtPayload, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '1d' });

        res.json({ token, user: { id: user.id, email: user.email, role: user.role, employee_id: user.employee_id } });
    } catch (error) {
        console.error("Google login error:", error);
        res.status(500).json({ error: 'Server error during Google login' });
    }
};

module.exports = {
    register,
    login,
    changePassword,
    googleLogin
};
