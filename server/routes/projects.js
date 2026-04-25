const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');
const { verifyToken } = require('../middleware/auth');
const upload = require('../middleware/upload');

// GET /api/projects - Get all projects (public)
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/projects/all - Get all projects including inactive (admin)
router.get('/all', verifyToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/projects - Create project (admin)
router.post('/', verifyToken, upload.single('image'), async (req, res) => {
  try {
    const newProject = {
      title: req.body.title,
      description: req.body.description,
      live_url: req.body.live_url || null,
      github_url: req.body.github_url,
      display_order: parseInt(req.body.display_order) || 0,
      is_active: req.body.is_active === 'true' || req.body.is_active === true
    };

    if (req.file) {
      newProject.image_url = `/uploads/${req.file.filename}`;
    } else if (req.body.image_url) {
      newProject.image_url = req.body.image_url;
    }

    const { data, error } = await supabase
      .from('projects')
      .insert([newProject])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/projects/:id - Update project (admin)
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
    if (updateData.is_active !== undefined) {
      updateData.is_active = updateData.is_active === 'true' || updateData.is_active === true;
    }

    const { data, error } = await supabase
      .from('projects')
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

// DELETE /api/projects/:id - Delete project (admin)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

