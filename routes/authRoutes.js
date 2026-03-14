const express = require("express");
const router = express.Router();

const {register, login} = require("../controllers/authControllers");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);

router.get("/dashboard", authMiddleware, (req, res) =>{
    res.json({
        message: "welcome to the protected dashboard"
    });
});

module.exports = router;