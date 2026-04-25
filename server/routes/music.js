const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

// GET /api/music - Get current music track (public)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('music')
      .select('*')
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/music - Update music track (admin)
router.put('/', verifyToken, upload.single('audio'), async (req, res) => {
  try {
    const updateData = {
      title: req.body.title,
      artist: req.body.artist,
      updated_at: new Date().toISOString()
    };

    if (req.file) {
      updateData.audio_url = `/uploads/${req.file.filename}`;
    } else if (req.body.audio_url) {
      updateData.audio_url = req.body.audio_url;
    }

    const { data: existing } = await supabase.from('music').select('id').single();
    const id = existing ? existing.id : null;

    const { data, error } = await supabase
      .from('music')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

