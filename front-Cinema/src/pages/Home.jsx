import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getNotes } from '../services/api';
import NoteCard from '../components/NoteCard';

const Home = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    upcoming: 0
  });
  const [recentNotes, setRecentNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const notes = await getNotes();
      
      // Calcular estadísticas
      const total = notes.length;
      const pending = notes.filter(n => n.completed === 0 || n.completed === false).length;
      
      // Próximos 7 días
      const today = new Date();
      const nextWeek = new Date(today);
      nextWeek.setDate(nextWeek.getDate() + 7);
      
      const upcoming = notes.filter(n => {
        const noteDate = new Date(n.note_date);
        return (n.completed === 0 || n.completed === false) && noteDate >= today && noteDate <= nextWeek;
      }).length;

      // Últimas 5 notas
      const recent = [...notes]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 5);

      setStats({ total, pending, upcoming });
      setRecentNotes(recent);
      setError(null);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Error al cargar los datos. ¿El backend está corriendo?');
    } finally {
      setLoading(false);
    }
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
          onClick={fetchDashboardData}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header con gradiente */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl shadow-xl p-8"
      >
        <h1 className="text-4xl font-bold mb-2">
          ¡Bienvenido a MiDiario! 👋
        </h1>
        <p className="text-blue-100 text-lg">
          Organiza tus ideas, tareas y pensamientos en un solo lugar
        </p>
      </motion.div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Notas</p>
              <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="text-4xl">📚</div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Pendientes</p>
              <p className="text-3xl font-bold text-gray-800">{stats.pending}</p>
            </div>
            <div className="text-4xl">⏳</div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Próximos 7 días</p>
              <p className="text-3xl font-bold text-gray-800">{stats.upcoming}</p>
            </div>
            <div className="text-4xl">📅</div>
          </div>
        </motion.div>
      </div>

      {/* Notas recientes */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <span className="mr-2">📝</span> Notas Recientes
          </h2>
          <Link
            to="/notes"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
          >
            <span>Ver todas</span>
            <span>→</span>
          </Link>
        </div>

        {recentNotes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-gray-500 text-lg mb-4">
              No hay notas aún. ¡Crea tu primera nota!
            </p>
            <Link
              to="/notes?new=true"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Crear mi primera nota
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={() => {}}
                onToggleComplete={() => {}}
              />
            ))}
          </div>
        )}
      </div>

      {/* Botón flotante para crear nota */}
      <Link
        to="/notes?new=true"
        className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all hover:scale-110 z-50"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </Link>
    </div>
  );
};

export default Home;