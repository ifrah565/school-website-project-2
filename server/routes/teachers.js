const express = require('express');
const router = express.Router();
const Teacher = require('../models/Teacher');

router.get('/', async (req, res) => {
  try {
    const list = await Teacher.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { fullName, subjects, bio, imageUrl } = req.body;
    const t = new Teacher({ fullName, subjects, bio, imageUrl });
    await t.save();
    res.status(201).json(t);
  } catch (err) {
    res.status(400).json({ message: 'Bad request', error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Bad request', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const removed = await Teacher.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
