const Post = require("../models/Post");

// Create a new post
const createPost = async (req, res) => {
  try {
    const { content, platforms, media } = req.body;

    // Validation
    if (!content || !platforms || platforms.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Content and at least one platform are required.",
      });
    }

    const newPost = await Post.create({
      content,
      platforms,
      media: media || "",
      characterCount: content.length,
    });

    res.status(201).json({
      success: true,
      message: "Post created successfully.",
      data: newPost,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get all posts
const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createPost,
  getPosts,
};