import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getNote, updateNote, deleteNote } from '../services/api';
import NoteForm from '../components/NoteForm';

const NoteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchNote();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchNote = async () => {
    try {
      const data = await getNote(id);
      setNote(data);
    } catch (error) {
      console.error('Error fetching note:', error);
      navigate('/notes');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (noteData) => {
    try {
      const updatedNote = await updateNote(id, noteData);
      setNote(updatedNote);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating note:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de eliminar esta nota?')) {
      try {
        await deleteNote(id);
        navigate('/notes');
      } catch (error) {
        console.error('Error deleting note:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Nota no encontrada</p>
      </div>
    );
  }

  if (isEditing) {
    return (
      <NoteForm
        note={note}
        onSubmit={handleUpdate}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            {note.title}
          </h1>
          <div className="flex space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Editar
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              Eliminar
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <span className={`px-3 py-1 rounded-full text-sm ${
            note.category === 'personal' ? 'bg-purple-100 text-purple-800' :
            note.category === 'trabajo' ? 'bg-blue-100 text-blue-800' :
            note.category === 'estudio' ? 'bg-indigo-100 text-indigo-800' :
            note.category === 'salud' ? 'bg-green-100 text-green-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {note.category}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm ${
            note.priority === 'baja' ? 'bg-green-100 text-green-800' :
            note.priority === 'media' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {note.priority}
          </span>
          {note.completed && (
            <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
              Completada
            </span>
          )}
        </div>

        <div className="prose max-w-none mb-6">
          <p className="text-gray-700 whitespace-pre-wrap">
            {note.content}
          </p>
        </div>

        <div className="border-t pt-4 text-sm text-gray-500">
          <p>📅 Fecha: {new Date(note.note_date).toLocaleDateString()}</p>
          <p>🕒 Creada: {new Date(note.created_at).toLocaleString()}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default NoteDetail;