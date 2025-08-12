const express = require("express");
const postRoutes = require("./routes/posts-routes.js");

const router = express.Router();

router.use("/post", postRoutes);

module.exports = router;