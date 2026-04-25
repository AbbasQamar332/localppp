const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

// GET /api/settings - Get site settings (public)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/settings - Update site settings (admin)
router.put('/', verifyToken, upload.single('resume'), async (req, res) => {
  try {
    const updateData = {
      updated_at: new Date().toISOString()
    };

    if (req.body.recruiter_mode !== undefined) {
      updateData.recruiter_mode = req.body.recruiter_mode === 'true' || req.body.recruiter_mode === true;
    }
    if (req.body.theme_color) updateData.theme_color = req.body.theme_color;
    if (req.body.spotify_color) updateData.spotify_color = req.body.spotify_color;

    if (req.file) {
      updateData.resume_url = `/uploads/${req.file.filename}`;
    } else if (req.body.resume_url) {
      updateData.resume_url = req.body.resume_url;
    }

    const { data: existing } = await supabase.from('site_settings').select('id').single();
    const id = existing ? existing.id : null;

    const { data, error } = await supabase
      .from('site_settings')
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

