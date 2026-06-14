const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            messgage: "Unauthorized"
        });
    }

    const base64 = authHeader.split(" ")[1];

    const credentials = Buffer.from(base64, "base64").toString();

    const [username, password] = credentials.split(":");

    if (username === "admin" && password === "00000") {
        next();
    } else {
        res.status(401).json({
            message: "Invalid credentials"
        });
    }
};

module.exports = auth;