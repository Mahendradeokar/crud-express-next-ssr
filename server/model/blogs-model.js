const DB = require("./../service/db-service.js")
const data = require("./../dummyData/blogs-post.js");

class BlogDB extends DB {
  constructor(data) {
    super(data);
  }
}

const BlogModel = new BlogDB(data);

module.exports = BlogModel;
