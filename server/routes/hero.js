const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

// GET /api/hero - Get hero data (public)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('hero')
      .select('*')
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/hero - Update hero data (admin only)
router.put('/', verifyToken, upload.single('photo'), async (req, res) => {
  try {
    const updateData = { ...req.body, updated_at: new Date().toISOString() };
    
    if (req.file) {
      updateData.photo_url = `/uploads/${req.file.filename}`;
    }
    
    // Handle typing_phrases if sent as JSON string
    if (updateData.typing_phrases && typeof updateData.typing_phrases === 'string') {
      try {
        updateData.typing_phrases = JSON.parse(updateData.typing_phrases);
      } catch (e) {
        updateData.typing_phrases = updateData.typing_phrases.split(',').map(s => s.trim());
      }
    }

    const { data, error } = await supabase
      .from('hero')
      .update(updateData)
      .eq('id', req.body.id || (await supabase.from('hero').select('id').single()).data.id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

