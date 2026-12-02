const token = "xyz";
const isAuthenticated = token === "xyz";
export const adminAuth = (req, res, next) => {
    if (isAuthenticated) {
        console.log("User is authentictaed");
        next();
    } else {
        console.log("User is not authenticated");
        res.status(401).send("Unauthorized");
    }
};
