const authSecurity = (req, res, next) => {

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "Access Denied"
        });
    }

    if (token !== "inventory-token") {
        return res.status(401).json({
            message: "Invalid Token"
        });
    }

    next();
};

module.exports = authSecurity;