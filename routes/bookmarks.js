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

//get all
router.get('/', async (req, res) => {
    try {
        const bookmarks = await Bookmark.find({ user: req.user.id });
        res.json(bookmarks);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

//just one
router.get('/:id', async (req, res) => {
    try {
        const bookmark = await Bookmark.findOne({
            _id: req.params.id,
            user: req.user.id,
        });
        if (!bookmark) {
            return res.status(404).json({ message: 'Not found' });
        }
        res.json(bookmark);
    } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
    }
});

//update
router.put('/:id', async (req, res) => {
    try {
        const bookmark = await Bookmark.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { title: req.body.title, url: req.body.url },
            { new: true, runValidators: true }
        );
        if (!bookmark) {
            return res.status(404).json({ message: 'Not found' });
        }
        res.json(bookmark);
    } catch (err) {
        res.status(400).json({ message: 'Invalid id or data' });
    }
});

//delete
router.delete('/:id', async (req, res) => {
    try {
        const bookmark = await Bookmark.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });
        if (!bookmark) {
            return res.status(404).json({ message: 'Not found' });
        }
        res.json({ message: 'Deleted', bookmark });
    } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
    }
});

module.exports = router;