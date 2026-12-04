const express = require('express');
const Bookmark = require('../models/bookmark');
const { authMiddleware } = require('../utils/auth');

const router = express.Router();
router.use(authMiddleware);

//post
router.post('/', async (req, res) => {
    try {
        const { title, url } = req.body;
        if (!title) {
            return res.status(400).json({ message: 'Title required' });
        }
        const bookmark = await Bookmark.create({
            title,
            url,
            user: req.user.id,
        });
        res.status(201).json(bookmark);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

//get
router.get('/', async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id });
    res.json(bookmarks);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});
