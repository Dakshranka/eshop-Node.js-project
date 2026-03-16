const validateLoginRequest = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: true,
            message: 'Email and password are required',
        });
    }

    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({
            error: true,
            message: 'Email and password must be valid strings',
        });
    }

    next();
};

module.exports = { validateLoginRequest };
