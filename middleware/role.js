module.exports = (role) => {
    return (req, res, next) => {
        if (req.session.role === role) {
            next();
        } else {
            res.status(403).send("Brak dostępu - to nie jest twoja rola!");
        }
    };
};