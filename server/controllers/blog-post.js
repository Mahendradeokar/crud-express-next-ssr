const DBModel = require("./../model/blogs-model");
const APIError = require("./../service/error-service");
const { z } = require("zod");
const {
  createPostSchema,
  deletePostByIdSchema,
  getPostByIdSchema,
  updatePostByIdSchema,
} = require("./../lib/validations");

const getAllPost = async (req, res) => {
  const allPost = DBModel.find(null, {
    sort: -1,
  });
  return res.status(200).json(allPost);
};

const getPostById = async (req, res) => {
  const id = req.params.id;
  const valid = getPostByIdSchema.safeParse({
    postId: id,
  });

  if (valid.error) {
    throw new APIError({
      code: "bad_request",
      status: 403,
      details: z.prettifyError(valid.error),
    });
  }

  const post = DBModel.findOne({ id: id });

  if (!post) {
    throw new APIError({
      code: "not_found",
      status: 404,
    });
  }
  return res.status(200).json(post);
};

const createPost = async (req, res) => {
  const body = req.body;

  const valid = createPostSchema.safeParse(body);

  if (valid.error) {
    throw new APIError({
      code: "bad_request",
      status: 403,
      details: z.prettifyError(valid.error),
    });
  }

  const created = DBModel.create(body);
  return res.status(201).json(created);
};

const updatePostById = async (req, res) => {
  const id = req.params.id;
  const body = req.body;
  const valid = updatePostByIdSchema.safeParse({
    postId: id,
    ...body,
  });

  if (valid.error) {
    throw new APIError({
      code: "bad_request",
      status: 403,
      details: z.prettifyError(valid.error),
    });
  }

  const post = DBModel.findOne({ id: id });
  if (!post) {
    throw new APIError({
      code: "not_found",
      status: 404,
    });
  }

  const updated = DBModel.update({ id: id }, body);
  return res.status(200).json(updated);
};

const deletePostById = async (req, res) => {
  const id = req.params.id;
  const valid = deletePostByIdSchema.safeParse({
    postId: id,
  });

  if (valid.error) {
    throw new APIError({
      code: "bad_request",
      status: 403,
      details: z.prettifyError(valid.error),
    });
  }

  const post = DBModel.findOne({ id: id });
  if (!post) {
    throw new APIError({
      code: "not_found",
      status: 404,
    });
  }

  DBModel.delete({ id: id });
  return res.status(200).json("Ok");
};

module.exports = {
  getAllPost,
  getPostById,
  createPost,
  deletePostById,
  updatePostById,
};
