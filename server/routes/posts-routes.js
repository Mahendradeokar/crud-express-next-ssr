const express = require("express");
const asyncWrapper = require("../lib/async-wrapper.js")
const { getAllPost, createPost, deletePostById, getPostById, updatePostById } = require("./../controllers/blog-post.js")

const router = express.Router();


router.get("/", asyncWrapper(getAllPost));
router.get("/:id", asyncWrapper(getPostById));
router.post("/", asyncWrapper(createPost));
router.put("/:id", asyncWrapper(updatePostById));
router.delete("/:id", asyncWrapper(deletePostById));


module.exports = router;
