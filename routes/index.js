var express = require("express");
var router = express.Router();
const authenticateToken = require("../middleware/auth");

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});

router.get("/protected", authenticateToken, (req, res) => {
  res.json({ message: "Protected data", userId: req.user.id });
});

module.exports = router;
