const NoteModel = require('../models/noteModel');

const NoteController = {
  getAll: async (req, res, next) => {
    try {
      // Versión simplificada para probar
      res.json([{ 
        id: 1, 
        title: 'Nota de prueba', 
        content: 'Contenido de prueba',
        category: 'personal',
        priority: 'media',
        note_date: new Date().toISOString().split('T')[0],
        completed: 0
      }]);
    } catch (error) {
      next(error);
    }
  },

  getById: async (req, res, next) => {
    try {
      const { id } = req.params;
      res.json({ 
        id: parseInt(id), 
        title: 'Nota de prueba', 
        content: 'Contenido de prueba',
        category: 'personal',
        priority: 'media',
        note_date: new Date().toISOString().split('T')[0],
        completed: 0
      });
    } catch (error) {
      next(error);
    }
  },

  getByDate: async (req, res, next) => {
    try {
      const { date } = req.params;
      res.json([{ 
        id: 1, 
        title: 'Nota de prueba', 
        content: 'Contenido de prueba',
        category: 'personal',
        priority: 'media',
        note_date: date,
        completed: 0
      }]);
    } catch (error) {
      next(error);
    }
  },

  create: async (req, res, next) => {
    try {
      const { title, note_date } = req.body;
      
      if (!title || !note_date) {
        return res.status(400).json({ error: 'Título y fecha son requeridos' });
      }

      res.status(201).json({ 
        id: 999, 
        ...req.body,
        message: 'Nota creada (modo prueba)'
      });
    } catch (error) {
      next(error);
    }
  },

  update: async (req, res, next) => {
    try {
      const { id } = req.params;
      res.json({ 
        id: parseInt(id), 
        ...req.body,
        message: 'Nota actualizada (modo prueba)'
      });
    } catch (error) {
      next(error);
    }
  },

  delete: async (req, res, next) => {
    try {
      const { id } = req.params;
      res.json({ message: `Nota ${id} eliminada (modo prueba)` });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = NoteController;