const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');
const { verifyToken } = require('../middleware/auth');

// GET /api/socials - Get active social links (public)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('social_links')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/socials/all - Get all social links (admin)
router.get('/all', verifyToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('social_links')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/socials - Create social link (admin)
router.post('/', verifyToken, async (req, res) => {
  try {
    const newLink = {
      platform: req.body.platform,
      url: req.body.url,
      icon_url: req.body.icon_url || null,
      display_order: parseInt(req.body.display_order) || 0,
      is_active: req.body.is_active === 'true' || req.body.is_active === true
    };

    const { data, error } = await supabase
      .from('social_links')
      .insert([newLink])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/socials/:id - Update social link (admin)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData.id;
    if (updateData.display_order) updateData.display_order = parseInt(updateData.display_order);
    if (updateData.is_active !== undefined) {
      updateData.is_active = updateData.is_active === 'true' || updateData.is_active === true;
    }

    const { data, error } = await supabase
      .from('social_links')
      .update(updateData)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/socials/:id - Delete social link (admin)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('social_links')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Social link deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

