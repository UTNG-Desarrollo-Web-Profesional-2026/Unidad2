import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { getNotes, deleteNote, updateNote, createNote } from '../services/api';
import NoteCard from '../components/NoteCard';
import NoteForm from '../components/NoteForm';

const Notes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(searchParams.get('new') === 'true');
  const [filters, setFilters] = useState({
    category: 'todas',
    priority: 'todas',
    status: 'todas',
    search: ''
  });

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [notes, filters]);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const data = await getNotes();
      setNotes(data);
      setError(null);
    } catch (error) {
      console.error('Error fetching notes:', error);
      setError('Error al cargar las notas. ¿El backend está corriendo?');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...notes];

    // Filtro por categoría
    if (filters.category !== 'todas') {
      result = result.filter(note => note.category === filters.category);
    }

    // Filtro por prioridad
    if (filters.priority !== 'todas') {
      result = result.filter(note => note.priority === filters.priority);
    }

    // Filtro por estado (maneja tanto boolean como 0/1)
    if (filters.status === 'completadas') {
      result = result.filter(note => note.completed === true || note.completed === 1);
    } else if (filters.status === 'pendientes') {
      result = result.filter(note => note.completed === false || note.completed === 0);
    }

    // Búsqueda por título
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(note =>
        note.title.toLowerCase().includes(searchLower)
      );
    }

    setFilteredNotes(result);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta nota?')) {
      try {
        await deleteNote(id);
        setNotes(notes.filter(note => note.id !== id));
      } catch (error) {
        console.error('Error deleting note:', error);
        alert('Error al eliminar la nota');
      }
    }
  };

  const handleToggleComplete = async (id, completed) => {
    try {
      const note = notes.find(n => n.id === id);
      // Convertir boolean a número (0/1) para el backend
      const completedValue = completed ? 1 : 0;
      await updateNote(id, { ...note, completed: completedValue });
      setNotes(notes.map(n => 
        n.id === id ? { ...n, completed: completedValue } : n
      ));
    } catch (error) {
      console.error('Error updating note:', error);
      alert('Error al actualizar la nota');
    }
  };

  const handleCreateNote = async (noteData) => {
    try {
      // Asegurar que completed sea 0/1
      const newNoteData = {
        ...noteData,
        completed: noteData.completed ? 1 : 0
      };
      const newNote = await createNote(newNoteData);
      setNotes([newNote, ...notes]);
      setShowForm(false);
      setSearchParams({});
    } catch (error) {
      console.error('Error creating note:', error);
      alert('Error al crear la nota');
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error: </strong>
        <span className="block sm:inline">{error}</span>
        <button 
          onClick={fetchNotes}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">
          📝 Mis Notas
        </h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          + Nueva Nota
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            name="search"
            placeholder="Buscar por título..."
            value={filters.search}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="todas">Todas las categorías</option>
            <option value="personal">Personal</option>
            <option value="trabajo">Trabajo</option>
            <option value="estudio">Estudio</option>
            <option value="salud">Salud</option>
            <option value="otros">Otros</option>
          </select>

          <select
            name="priority"
            value={filters.priority}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="todas">Todas las prioridades</option>
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>

          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="todas">Todos los estados</option>
            <option value="pendientes">Pendientes</option>
            <option value="completadas">Completadas</option>
          </select>
        </div>
      </div>

      {/* Formulario de nueva nota */}
      <AnimatePresence>
        {showForm && (
          <NoteForm
            onSubmit={handleCreateNote}
            onCancel={() => {
              setShowForm(false);
              setSearchParams({});
            }}
          />
        )}
      </AnimatePresence>

      {/* Lista de notas */}
      {filteredNotes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white rounded-lg shadow-md"
        >
          <div className="text-6xl mb-4">📝</div>
          <p className="text-gray-500 text-lg mb-4">
            No hay notas que coincidan con los filtros
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Crear nueva nota
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredNotes.map((note) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                layout
              >
                <NoteCard
                  note={note}
                  onDelete={handleDelete}
                  onToggleComplete={handleToggleComplete}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default Notes;