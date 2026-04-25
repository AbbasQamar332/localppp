const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabase');
const { verifyToken } = require('../middleware/auth');

// GET /api/timeline/items - Get all timeline items (public)
router.get('/items', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('timeline_items')
      .select('*, projects(title)')
      .order('display_order', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/timeline/items/:projectId - Get items for specific project
router.get('/items/project/:projectId', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('timeline_items')
      .select('*')
      .eq('project_id', req.params.projectId)
      .order('display_order', { ascending: true });

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/timeline/items - Create timeline item (admin)
router.post('/items', verifyToken, async (req, res) => {
  try {
    const newItem = {
      project_id: req.body.project_id,
      title: req.body.title,
      description: req.body.description,
      milestone_date: req.body.milestone_date || null,
      display_order: parseInt(req.body.display_order) || 0
    };

    const { data, error } = await supabase
      .from('timeline_items')
      .insert([newItem])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/timeline/items/:id - Update timeline item (admin)
router.put('/items/:id', verifyToken, async (req, res) => {
  try {
    const updateData = { ...req.body };
    delete updateData.id;
    if (updateData.display_order) updateData.display_order = parseInt(updateData.display_order);

    const { data, error } = await supabase
      .from('timeline_items')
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

// DELETE /api/timeline/items/:id - Delete timeline item (admin)
router.delete('/items/:id', verifyToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('timeline_items')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Timeline item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========== IMPACTS ==========

// GET /api/timeline/impacts - Get all impacts (public)
router.get('/impacts', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('timeline_impacts')
      .select('*, projects(title)');

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/timeline/impacts/:projectId - Get impact for specific project
router.get('/impacts/:projectId', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('timeline_impacts')
      .select('*')
      .eq('project_id', req.params.projectId)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/timeline/impacts/:projectId - Update impact (admin)
router.put('/impacts/:projectId', verifyToken, async (req, res) => {
  try {
    const updateData = {
      title: req.body.title,
      summary: req.body.summary,
      metrics: req.body.metrics,
      next_steps: req.body.next_steps,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('timeline_impacts')
      .update(updateData)
      .eq('project_id', req.params.projectId)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

