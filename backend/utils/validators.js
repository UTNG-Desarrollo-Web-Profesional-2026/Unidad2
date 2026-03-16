const validateNote = (note) => {
  const errors = [];

  if (!note.title || note.title.trim().length === 0) {
    errors.push('El título es requerido');
  }

  if (note.title && note.title.length > 255) {
    errors.push('El título no puede tener más de 255 caracteres');
  }

  if (!note.note_date) {
    errors.push('La fecha es requerida');
  }

  const validCategories = ['personal', 'trabajo', 'estudio', 'salud', 'otros'];
  if (note.category && !validCategories.includes(note.category)) {
    errors.push('Categoría no válida');
  }

  const validPriorities = ['baja', 'media', 'alta'];
  if (note.priority && !validPriorities.includes(note.priority)) {
    errors.push('Prioridad no válida');
  }

  return errors;
};

module.exports = { validateNote };