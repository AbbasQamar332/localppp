const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

// GET /api/skills - Get all skills (public)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/skills - Add new skill (admin)
router.post('/', verifyToken, upload.single('icon'), async (req, res) => {
  try {
    const newSkill = {
      name: req.body.name,
      category: req.body.category || 'tech',
      display_order: parseInt(req.body.display_order) || 0
    };
    
    if (req.file) {
      newSkill.icon_url = `/uploads/${req.file.filename}`;
    } else if (req.body.icon_url) {
      newSkill.icon_url = req.body.icon_url;
    }

    const { data, error } = await supabase
      .from('skills')
      .insert([newSkill])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/skills/:id - Update skill (admin)
router.put('/:id', verifyToken, upload.single('icon'), async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData.id;
    
    if (req.file) {
      updateData.icon_url = `/uploads/${req.file.filename}`;
    }
    if (updateData.display_order) {
      updateData.display_order = parseInt(updateData.display_order);
    }

    const { data, error } = await supabase
      .from('skills')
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

// DELETE /api/skills/:id - Delete skill (admin)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('skills')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Skill deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

