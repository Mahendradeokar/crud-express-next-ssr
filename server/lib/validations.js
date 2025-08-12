const { z } = require("zod");

const getPostByIdSchema = z.object({
  postId: z.string().nonempty(), 
})

const createPostSchema = z.object({
  title: z.string().nonempty(),
  content: z.string().nonempty(),
})


const updatePostByIdSchema = createPostSchema.extend({
  postId: z.string().nonempty(),
})

const deletePostByIdSchema = z.object({
  postId: z.string().nonempty(),
})

module.exports = {
  getPostByIdSchema,
  createPostSchema,
  updatePostByIdSchema,
  deletePostByIdSchema, 
}