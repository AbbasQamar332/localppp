const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

// GET /api/hobbies - Get all hobbies (public)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('hobbies')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/hobbies - Create hobby (admin)
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const newHobby = {
      title: req.body.title,
      description: req.body.description,
      display_order: parseInt(req.body.display_order) || 0
    };

    if (req.file) {
      newHobby.image_url = `/uploads/${req.file.filename}`;
    } else if (req.body.image_url) {
      newHobby.image_url = req.body.image_url;
    }

    const { data, error } = await supabase
      .from('hobbies')
      .insert([newHobby])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/hobbies/:id - Update hobby (admin)
router.put('/:id', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData.id;
    
    if (req.file) {
      updateData.image_url = `/uploads/${req.file.filename}`;
    }
    if (updateData.display_order) {
      updateData.display_order = parseInt(updateData.display_order);
    }

    const { data, error } = await supabase
      .from('hobbies')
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

// DELETE /api/hobbies/:id - Delete hobby (admin)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('hobbies')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Hobby deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

