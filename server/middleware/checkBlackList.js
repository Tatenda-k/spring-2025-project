
import { tokenBlacklist } from '../models/tokenBlacklist.js';


export  function checkTokenBlacklist(req, res, next) {
        const authHeader = req.headers.authorization;
        if (authHeader) {
            const token = authHeader.split(' ')[1];
            if (tokenBlacklist.has(token)) {
            return res.status(401).json({ error: 'Token has been revoked' });
            }
        }
        next();
    }