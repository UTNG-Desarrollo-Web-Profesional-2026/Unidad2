const { promisePool } = require('../config/db');

const NoteModel = {
  getAll: async () => {
    const [rows] = await promisePool.query(
      'SELECT * FROM notes ORDER BY note_date DESC, created_at DESC'
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await promisePool.query(
      'SELECT * FROM notes WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  getByDate: async (date) => {
    const [rows] = await promisePool.query(
      'SELECT * FROM notes WHERE note_date = ? ORDER BY created_at DESC',
      [date]
    );
    return rows;
  },

  create: async (noteData) => {
    const { title, content, category, priority, note_date, completed } = noteData;
    
    const [result] = await promisePool.query(
      `INSERT INTO notes (title, content, category, priority, note_date, completed)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [title, content || '', category || 'personal', priority || 'media', note_date, completed || 0]
    );
    
    return result.insertId;
  },

  update: async (id, noteData) => {
    const { title, content, category, priority, note_date, completed } = noteData;
    
    let updates = [];
    let values = [];

    if (title !== undefined) {
      updates.push('title = ?');
      values.push(title);
    }
    if (content !== undefined) {
      updates.push('content = ?');
      values.push(content);
    }
    if (category !== undefined) {
      updates.push('category = ?');
      values.push(category);
    }
    if (priority !== undefined) {
      updates.push('priority = ?');
      values.push(priority);
    }
    if (note_date !== undefined) {
      updates.push('note_date = ?');
      values.push(note_date);
    }
    if (completed !== undefined) {
      updates.push('completed = ?');
      values.push(completed);
    }

    if (updates.length === 0) return null;

    values.push(id);
    const [result] = await promisePool.query(
      `UPDATE notes SET ${updates.join(', ')} WHERE id = ?`,
      values
    );
    
    return result.affectedRows > 0;
  },

  delete: async (id) => {
    const [result] = await promisePool.query(
      'DELETE FROM notes WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }
};

module.exports = NoteModel;