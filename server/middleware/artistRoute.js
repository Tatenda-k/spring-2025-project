export function artistRoute(req, res, next) {

    if (req.user.token.role !== 'artist'){
                return res.status(403).json({ error: 'Access denied. Only artists allowed' });
    }

    next();
}